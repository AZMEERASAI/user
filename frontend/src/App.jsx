import { useAuth } from "./context/AuthContext";
import AuthPanel from "./components/AuthPanel";
import HomePage from "./components/HomePage";

export default function App() {
  const { user, ready } = useAuth();

  return (
    <div className="min-h-screen p-4 md:p-10 bg-gradient-to-br from-indigo-100 via-white to-rose-100 dark:from-slate-900 dark:to-slate-800 transition-all">
      {!ready ? (
        <div className="text-center text-slate-600 dark:text-slate-200 mt-16">Checking session...</div>
      ) : null}
      {ready ? (user ? <HomePage /> : <AuthPanel />) : null}
    </div>
  );
}
