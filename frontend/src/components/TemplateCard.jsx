import { composeGreetingImage } from "../utils/imageComposer";

export default function TemplateCard({ template, user, onPremiumAttempt }) {
  const dataUrlToFile = async (dataUrl, filename) => {
    const res = await fetch(dataUrl);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type || "image/png" });
  };

  const shareTarget = async (finalImageUrl, platform) => {
    const title = "My Greeting";
    const text = "Check my custom greeting!";
    const body = `${text}\n\n(Your image was downloaded. If direct sharing isn’t supported on this device, please attach/upload the image manually.)`;
    const encodedText = encodeURIComponent(text);
    const encodedBody = encodeURIComponent(body);

    const filename = `${template.title.replaceAll(" ", "_")}.png`;

    // Best effort: native share with the actual image file (works on many mobiles).
    try {
      if (navigator?.canShare && navigator?.share) {
        const file = await dataUrlToFile(finalImageUrl, filename);
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ title, text, files: [file] });
          return;
        }
      }
    } catch {
      // Fall back to URL-based sharing / download + open.
    }

    if (platform === "whatsapp") {
      // WhatsApp cannot accept a data: URL as an attachment via URL params.
      // We open WhatsApp with text only; the image is already downloaded.
      const isProbablyMobile =
        typeof navigator !== "undefined" &&
        /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent || "");

      const waUrl = isProbablyMobile
        ? `https://api.whatsapp.com/send?text=${encodedText}`
        : `https://web.whatsapp.com/send?text=${encodedText}`;

      window.open(waUrl, "_blank", "noopener,noreferrer");
    } else if (platform === "email") {
      // mailto: is often blocked by popup rules when using window.open.
      window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodedBody}`;
    } else {
      // Instagram doesn't support attaching files from desktop web; open Instagram and let user upload.
      window.open("https://www.instagram.com/", "_blank", "noopener,noreferrer");
      alert("Instagram doesn’t allow direct web prefill. The image was downloaded — please upload it manually in Instagram.");
    }
  };

  const handleGenerate = async () => {
    if (template.isPremium) {
      onPremiumAttempt();
      return;
    }
    const merged = await composeGreetingImage({
      templateUrl: template.imageUrl,
      userName: user?.name,
      profileUrl: user?.profilePicture
    });

    const a = document.createElement("a");
    a.href = merged;
    a.download = `${template.title.replaceAll(" ", "_")}.png`;
    a.click();

    return merged;
  };

  const handleShare = async (platform) => {
    try {
      const merged = await handleGenerate();
      if (!merged) return;
      await shareTarget(merged, platform);
    } catch (_error) {
      alert("Image generation failed. Try another image.");
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <img
          loading="lazy"
          src={template.imageUrl}
          alt={template.title}
          className="h-52 w-full object-cover"
        />
        <img
          src={user?.profilePicture}
          alt="profile"
          className="absolute top-3 left-3 h-12 w-12 rounded-full border-2 border-white object-cover"
          onError={(e) => {
            e.currentTarget.src = "/default-avatar.svg";
          }}
        />
        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-white font-bold bg-black/35 px-2 py-1 rounded">
          {user?.name}
        </div>
        <span
          className={`absolute bottom-3 right-3 text-xs px-2 py-1 rounded-full ${
            template.isPremium ? "bg-amber-400 text-black" : "bg-emerald-500 text-white"
          }`}
        >
          {template.isPremium ? "Premium" : "Free"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-800 dark:text-white">{template.title}</h3>
        <p className="text-xs text-slate-500 mt-1 capitalize">
          {template.category} · {template.subType}
        </p>
        <div className="grid grid-cols-2 gap-2 mt-3">
          <button
            className="rounded-lg bg-indigo-600 text-white text-sm py-2"
            onClick={async () => {
              try {
                await handleGenerate();
              } catch (_error) {
                alert("Image generation failed. Try another image.");
              }
            }}
          >
            Download
          </button>
          <button
            className="rounded-lg border border-slate-300 dark:border-slate-700 text-sm py-2"
            onClick={() => handleShare("whatsapp")}
          >
            WhatsApp
          </button>
          <button
            className="rounded-lg border border-slate-300 dark:border-slate-700 text-sm py-2"
            onClick={() => handleShare("instagram")}
          >
            Instagram
          </button>
          <button
            className="rounded-lg border border-slate-300 dark:border-slate-700 text-sm py-2"
            onClick={() => handleShare("email")}
          >
            Email
          </button>
        </div>
      </div>
    </div>
  );
}
