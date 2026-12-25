import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);
const HOST = process.env.HOST || "127.0.0.1";
const DATA_FILE = path.resolve(ROOT, process.env.DATA_FILE || "./data/store.json");
const ORIGINS = new Set((process.env.ALLOWED_ORIGINS || "http://127.0.0.1:5500,http://localhost:5500").split(",").map((value) => value.trim()).filter(Boolean));
const MAX_BODY = 64 * 1024;
const SESSION_DAYS = 14;
const TRUST_PROXY = process.env.TRUST_PROXY === "1" || process.env.RENDER === "true";
const MAX_PASSWORD = 200;
const MAX_USERS = 5000;
const MAX_INQUIRIES = 2000;
const MAX_SESSIONS_PER_USER = 10;
const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const LOGIN_MAX_FAILURES = 10;
const rateBuckets = new Map();
const loginFailures = new Map();

const emptyStore = () => ({ users: [], sessions: [], journeys: [], inquiries: [] });

async function loadStore() {
  await mkdir(path.dirname(DATA_FILE), { recursive: true });
  try {
    return { ...emptyStore(), ...JSON.parse(await readFile(DATA_FILE, "utf8")) };
  } catch (error) {
    // Only a missing file means a new store. A damaged one must not be overwritten.
    if (error.code !== "ENOENT") throw error;
    const store = emptyStore();
    await writeFile(DATA_FILE, JSON.stringify(store, null, 2));
    return store;
  }
}

let store = await loadStore();
let writeQueue = Promise.resolve();
function persist() {
  const write = writeQueue.then(async () => {
    await writeFile(`${DATA_FILE}.tmp`, JSON.stringify(store, null, 2));
    await rename(`${DATA_FILE}.tmp`, DATA_FILE);
  });
  writeQueue = write.catch(() => {});
  return write;
}

function json(res, status, payload, headers = {}) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers });
  res.end(JSON.stringify(payload));
}

function corsHeaders(origin) {
  if (!origin || !ORIGINS.has(origin)) return { vary: "Origin" };
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-headers": "content-type, authorization",
    "access-control-allow-methods": "GET, POST, PUT, OPTIONS",
    vary: "Origin"
  };
}

function normalizeEmail(value) { return String(value || "").trim().toLowerCase(); }
function clean(value, max = 5000) { return String(value || "").trim().slice(0, max); }
function validEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
function publicUser(user) { return { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt }; }
function hashPassword(password, salt = randomBytes(16).toString("hex")) { return `${salt}:${scryptSync(password, salt, 64).toString("hex")}`; }
function checkPassword(password, stored) {
  const [salt, expected] = String(stored).split(":");
  if (!salt || !expected) return false;
  const actual = scryptSync(password, salt, 64);
  const target = Buffer.from(expected, "hex");
  return actual.length === target.length && timingSafeEqual(actual, target);
}
const DUMMY_HASH = hashPassword(randomBytes(16).toString("hex"));
function loginBlocked(email) {
  const entry = loginFailures.get(email);
  if (entry && Date.now() - entry.start > LOGIN_WINDOW_MS) { loginFailures.delete(email); return false; }
  return Boolean(entry) && entry.count >= LOGIN_MAX_FAILURES;
}
function recordLoginFailure(email) {
  const entry = loginFailures.get(email) || { start: Date.now(), count: 0 };
  entry.count += 1;
  loginFailures.set(email, entry);
}
setInterval(() => {
  const now = Date.now();
  for (const [key, bucket] of rateBuckets) if (now - bucket.start > 60000) rateBuckets.delete(key);
  for (const [key, entry] of loginFailures) if (now - entry.start > LOGIN_WINDOW_MS) loginFailures.delete(key);
}, 60000).unref();
function tokenHash(token) { return createHash("sha256").update(token).digest("hex"); }

async function ensureAdmin() {
  const email = normalizeEmail(process.env.ADMIN_EMAIL);
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password || password.length < 8) return;
  if (!store.users.some((user) => user.email === email)) {
    store.users.push({ id: randomUUID(), name: "Admin", email, passwordHash: hashPassword(password), role: "admin", createdAt: new Date().toISOString() });
    await persist();
  }
}
await ensureAdmin();

function issueSession(user) {
  const token = randomBytes(32).toString("base64url");
  store.sessions = store.sessions.filter((session) => new Date(session.expiresAt) > new Date());
  const own = store.sessions.filter((session) => session.userId === user.id);
  const dropped = new Set(own.slice(0, Math.max(0, own.length - MAX_SESSIONS_PER_USER + 1)));
  store.sessions = store.sessions.filter((session) => !dropped.has(session));
  store.sessions.push({ tokenHash: tokenHash(token), userId: user.id, expiresAt: new Date(Date.now() + SESSION_DAYS * 86400000).toISOString() });
  return persist().then(() => token);
}

function authUser(req) {
  const header = String(req.headers.authorization || "");
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  const session = store.sessions.find((item) => item.tokenHash === tokenHash(token) && new Date(item.expiresAt) > new Date());
  return session ? store.users.find((user) => user.id === session.userId) : null;
}

function rateLimit(req, key = "public") {
  const forwarded = TRUST_PROXY ? String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() : "";
  const ip = forwarded || req.socket.remoteAddress || "unknown";
  const bucketKey = `${ip}:${key}`;
  const now = Date.now();
  const bucket = rateBuckets.get(bucketKey) || { start: now, count: 0 };
  if (now - bucket.start > 60000) { bucket.start = now; bucket.count = 0; }
  bucket.count += 1;
  rateBuckets.set(bucketKey, bucket);
  return bucket.count <= (key === "auth" ? 20 : 80);
}

async function body(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw new Error("payload_too_large");
    chunks.push(chunk);
  }
  if (!size) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const courses = [
  { id: "ai", title: "Applied AI", status: "available" },
  { id: "web", title: "Web Building", status: "available" },
  { id: "systems", title: "Systems and Workflows", status: "available" }
];

async function route(req, res) {
  const originHeaders = corsHeaders(req.headers.origin);
  if (req.method === "OPTIONS") { res.writeHead(204, originHeaders); return res.end(); }
  const send = (status, payload) => json(res, status, payload, originHeaders);
  const fail = (status, error) => send(status, { error });
  if (!rateLimit(req, req.url.startsWith("/api/auth") ? "auth" : "public")) return fail(429, "too_many_requests");
  if (!URL.canParse(req.url, "http://localhost")) return fail(400, "invalid_url");
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/api/health") return send(200, { ok: true, service: "lof9x-api", time: new Date().toISOString() });
    if (req.method === "GET" && url.pathname === "/api/courses") return send(200, { courses });

    if (req.method === "POST" && url.pathname === "/api/auth/register") {
      const input = await body(req); const name = clean(input.name, 100); const email = normalizeEmail(input.email); const password = String(input.password || "");
      if (name.length < 2 || !validEmail(email) || password.length < 8 || password.length > MAX_PASSWORD) return fail(400, "invalid_registration");
      if (store.users.length >= MAX_USERS) return fail(503, "registration_closed");
      if (store.users.some((user) => user.email === email)) return fail(409, "email_in_use");
      const user = { id: randomUUID(), name, email, passwordHash: hashPassword(password), role: "student", createdAt: new Date().toISOString() };
      store.users.push(user); const token = await issueSession(user); await persist(); return send(201, { user: publicUser(user), token });
    }

    if (req.method === "POST" && url.pathname === "/api/auth/login") {
      const input = await body(req) || {}; const email = clean(normalizeEmail(input.email), 254); const user = store.users.find((item) => item.email === email);
      if (loginBlocked(email)) return fail(429, "too_many_attempts");
      const valid = checkPassword(String(input.password || "").slice(0, MAX_PASSWORD), user ? user.passwordHash : DUMMY_HASH);
      if (!user || !valid) { recordLoginFailure(email); return fail(401, "invalid_credentials"); }
      loginFailures.delete(email);
      return send(200, { user: publicUser(user), token: await issueSession(user) });
    }

    const user = authUser(req);
    if (req.method === "GET" && url.pathname === "/api/me") return user ? send(200, { user: publicUser(user) }) : fail(401, "unauthorized");
    if (req.method === "POST" && url.pathname === "/api/auth/logout") {
      const token = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
      store.sessions = store.sessions.filter((session) => session.tokenHash !== tokenHash(token)); await persist(); return send(204, {});
    }

    if (req.method === "GET" && url.pathname === "/api/journey") {
      if (!user) return fail(401, "unauthorized");
      return send(200, { journey: store.journeys.find((item) => item.userId === user.id) || { track: null, step: 0 } });
    }
    if (req.method === "PUT" && url.pathname === "/api/journey") {
      if (!user) return fail(401, "unauthorized");
      const input = await body(req); const track = ["ai", "web", "systems"].includes(input.track) ? input.track : null; const step = Math.max(0, Math.min(4, Number(input.step) || 0));
      const current = store.journeys.find((item) => item.userId === user.id);
      if (current) Object.assign(current, { track, step, updatedAt: new Date().toISOString() }); else store.journeys.push({ userId: user.id, track, step, updatedAt: new Date().toISOString() });
      await persist(); return send(200, { journey: { track, step } });
    }

    if (req.method === "POST" && url.pathname === "/api/inquiries") {
      const input = await body(req); const name = clean(input.name, 100); const email = normalizeEmail(input.email); const need = clean(input.need, 40); const inquiry = clean(input.message, 4000);
      if (name.length < 2 || !validEmail(email) || !inquiry) return fail(400, "invalid_inquiry");
      if (store.inquiries.length >= MAX_INQUIRIES) return fail(503, "inbox_full");
      const record = { id: randomUUID(), name, email, need, message: inquiry, status: "new", createdAt: new Date().toISOString(), userId: user?.id || null };
      store.inquiries.push(record); await persist(); return send(201, { inquiry: { id: record.id, status: record.status } });
    }

    if (req.method === "GET" && url.pathname === "/api/admin/inquiries") {
      if (!user || user.role !== "admin") return fail(403, "admin_only");
      return send(200, { inquiries: store.inquiries.slice(-100).reverse() });
    }
    return fail(404, "not_found");
  } catch (error) {
    if (error.message === "payload_too_large") return fail(413, error.message);
    if (error instanceof SyntaxError) return fail(400, "invalid_json");
    console.error(error);
    return fail(500, "server_error");
  }
}

const server = http.createServer(route);
server.listen(PORT, HOST, () => console.log(`lof9x API listening on http://${HOST}:${PORT}`));
