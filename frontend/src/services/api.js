const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const jsonHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {})
});

export const api = {
  async register(payload) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Registration failed");
    return res.json();
  },

  async login(payload) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Login failed");
    return res.json();
  },

  async guestLogin() {
    const res = await fetch(`${API_BASE}/auth/guest`, { method: "POST" });
    if (!res.ok) throw new Error("Guest login failed");
    return res.json();
  },

  async refresh(refreshToken) {
    const res = await fetch(`${API_BASE}/auth/refresh`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify({ refreshToken })
    });
    if (!res.ok) throw new Error("Refresh failed");
    return res.json();
  },

  async logout(refreshToken) {
    await fetch(`${API_BASE}/auth/logout`, {
      method: "POST",
      headers: jsonHeaders(),
      body: JSON.stringify({ refreshToken })
    });
  },

  async getTemplates(params = {}) {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/templates${qs ? `?${qs}` : ""}`);
    if (!res.ok) throw new Error("Failed to fetch templates");
    return res.json();
  },

  async getMe(token) {
    const res = await fetch(`${API_BASE}/users/me`, {
      headers: jsonHeaders(token)
    });
    if (!res.ok) throw new Error("Unauthorized");
    return res.json();
  },

  async withAuthRetry(requester, session, setSession, clearSession) {
    try {
      return await requester(session.token);
    } catch (error) {
      if (!session.refreshToken) {
        clearSession();
        throw error;
      }
      const refreshed = await api.refresh(session.refreshToken);
      const nextSession = { ...session, token: refreshed.token };
      setSession(nextSession);
      return requester(refreshed.token);
    }
  },

  async updateProfile(payload, token) {
    const res = await fetch(`${API_BASE}/users/me`, {
      method: "PUT",
      headers: jsonHeaders(token),
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Profile update failed");
    return res.json();
  }
};
