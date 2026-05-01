import { useEffect, useMemo, useState } from "react";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import TemplateCard from "./TemplateCard";
import PremiumModal from "./PremiumModal";

const categoryOptions = [
  { label: "Birthday", value: "birthday" },
  { label: "Anniversary", value: "anniversary" },
  { label: "Festivals", value: "festivals" }
];

const tabOptions = ["all", "shayari", "joke", "updesh"];

export default function HomePage() {
  const { user, logout } = useAuth();
  const [templates, setTemplates] = useState([]);
  const [category, setCategory] = useState("all");
  const [tab, setTab] = useState("all");
  const [premiumOpen, setPremiumOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    api
      .getTemplates({ category, tab })
      .then(setTemplates)
      .catch(() => setTemplates([]));
  }, [category, tab]);

  const templateCountText = useMemo(
    () => `${templates.length} template${templates.length === 1 ? "" : "s"} found`,
    [templates.length]
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-800/90 backdrop-blur border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={user?.profilePicture}
              alt={user?.name}
              className="h-10 w-10 rounded-full border-2 border-indigo-500"
            />
            <div>
              <p className="text-xs text-slate-500">Welcome</p>
              <p className="font-semibold">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="rounded-lg border px-3 py-2 text-sm"
              onClick={() => setDarkMode((p) => !p)}
            >
              {darkMode ? "Light" : "Dark"}
            </button>
            <button className="rounded-lg border px-3 py-2 text-sm" onClick={logout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 md:p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <button
            onClick={() => setCategory("all")}
            className={`px-3 py-2 rounded-full text-sm ${
              category === "all"
                ? "bg-indigo-600 text-white"
                : "bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
            }`}
          >
            All
          </button>
          {categoryOptions.map((item) => (
            <button
              key={item.value}
              onClick={() => setCategory(item.value)}
              className={`px-3 py-2 rounded-full text-sm ${
                category === item.value
                  ? "bg-indigo-600 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {tabOptions.map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`px-3 py-1.5 rounded-lg text-sm capitalize ${
                tab === item
                  ? "bg-amber-500 text-white"
                  : "bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="text-sm text-slate-500 mb-4">{templateCountText}</p>

        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <TemplateCard
              key={template._id}
              template={template}
              user={user}
              onPremiumAttempt={() => setPremiumOpen(true)}
            />
          ))}
        </section>
      </main>

      <PremiumModal open={premiumOpen} onClose={() => setPremiumOpen(false)} />
    </div>
  );
}
