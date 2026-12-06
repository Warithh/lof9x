(() => {
  const TOKEN_KEY = "lof9x_api_token";
  const configuredBase = String(window.LOF9X_API_BASE || "").replace(/\/$/, "");

  async function request(path, options = {}) {
    if (!configuredBase) return null;
    const headers = { "content-type": "application/json", ...(options.headers || {}) };
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) headers.authorization = `Bearer ${token}`;
    const response = await fetch(`${configuredBase}${path}`, { ...options, headers });
    const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || "api_request_failed");
    return data;
  }

  const saveAuth = (data) => { if (data?.token) localStorage.setItem(TOKEN_KEY, data.token); return data; };
  window.lof9xApi = {
    enabled: Boolean(configuredBase),
    request,
    register: (payload) => request("/api/auth/register", { method: "POST", body: JSON.stringify(payload) }).then(saveAuth),
    login: (payload) => request("/api/auth/login", { method: "POST", body: JSON.stringify(payload) }).then(saveAuth),
    logout: () => request("/api/auth/logout", { method: "POST" }).finally(() => localStorage.removeItem(TOKEN_KEY)),
    me: () => request("/api/me"),
    getJourney: () => request("/api/journey"),
    saveJourney: (payload) => request("/api/journey", { method: "PUT", body: JSON.stringify(payload) }),
    submitInquiry: (payload) => request("/api/inquiries", { method: "POST", body: JSON.stringify(payload) })
  };
})();
