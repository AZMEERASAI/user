import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

const loadStored = () => {
  const raw = localStorage.getItem("greetings-auth");
  if (!raw) return { token: "", refreshToken: "", user: null };
  try {
    const parsed = JSON.parse(raw);
    return {
      token: parsed.token || "",
      refreshToken: parsed.refreshToken || "",
      user: parsed.user || null
    };
  } catch (_error) {
    return { token: "", refreshToken: "", user: null };
  }
};

export const AuthProvider = ({ children }) => {
  const [{ token, refreshToken, user }, setAuth] = useState(loadStored);
  const [ready, setReady] = useState(false);

  const setSession = (next) => {
    setAuth(next);
    localStorage.setItem("greetings-auth", JSON.stringify(next));
  };

  const logout = () => {
    if (refreshToken) {
      api.logout(refreshToken).catch(() => null);
    }
    setAuth({ token: "", refreshToken: "", user: null });
    localStorage.removeItem("greetings-auth");
  };

  useEffect(() => {
    const bootstrap = async () => {
      if (!token || !user) {
        setReady(true);
        return;
      }
      try {
        const me = await api.withAuthRetry(
          (accessToken) => api.getMe(accessToken),
          { token, refreshToken, user },
          setSession,
          logout
        );
        setSession({ token, refreshToken, user: me });
      } catch (_error) {
        logout();
      } finally {
        setReady(true);
      }
    };
    bootstrap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const value = useMemo(
    () => ({ token, refreshToken, user, ready, setSession, logout }),
    [token, refreshToken, user, ready]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
