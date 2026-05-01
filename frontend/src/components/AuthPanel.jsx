import { useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 bg-white dark:bg-slate-900 text-sm";

export default function AuthPanel() {
  const { setSession } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    profilePicture: "/default-avatar.svg"
  });

  const runAuth = async (action) => {
    setLoading(true);
    try {
      const data = await action();
      setSession({ token: data.token, refreshToken: data.refreshToken, user: data.user });
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Custom Greetings</h1>
      <p className="text-sm text-slate-500 mt-1">Create personalized wishes in one tap.</p>

      {isRegister && (
        <input
          className={`${inputClass} mt-4`}
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
        />
      )}

      <input
        className={`${inputClass} mt-3`}
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
      />
      <input
        className={`${inputClass} mt-3`}
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
      />

      {isRegister && (
        <input
          className={`${inputClass} mt-3`}
          placeholder="Profile image URL (optional)"
          value={form.profilePicture}
          onChange={(e) => setForm((p) => ({ ...p, profilePicture: e.target.value }))}
        />
      )}

      <button
        className="w-full mt-4 rounded-lg bg-indigo-600 text-white py-2 font-semibold disabled:opacity-70"
        disabled={loading}
        onClick={() =>
          runAuth(() =>
            isRegister
              ? api.register(form)
              : api.login({ email: form.email, password: form.password })
          )
        }
      >
        {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
      </button>

      <button
        className="w-full mt-3 rounded-lg border border-slate-300 dark:border-slate-700 py-2 text-sm"
        onClick={() => runAuth(() => api.guestLogin())}
      >
        Continue as Guest
      </button>

      <button
        className="w-full mt-3 text-sm text-indigo-600 dark:text-indigo-300"
        onClick={() => setIsRegister((p) => !p)}
      >
        {isRegister ? "Already have account? Login" : "Need an account? Register"}
      </button>
    </div>
  );
}
