export default function PremiumModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="max-w-sm w-full bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-xl">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upgrade to Premium</h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
          This template is premium. Unlock all premium greetings with a premium plan.
        </p>
        <div className="mt-5 flex gap-3">
          <button
            className="flex-1 rounded-lg bg-indigo-600 text-white py-2"
            onClick={onClose}
          >
            Got it
          </button>
          <button
            className="flex-1 rounded-lg border border-slate-300 dark:border-slate-700 py-2"
            onClick={onClose}
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
}
