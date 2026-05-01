const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const drawAvatarFallback = (ctx, { x, y, size, userName }) => {
  ctx.fillStyle = "#4f46e5";
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();

  const initials = (userName || "U")
    .trim()
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
  ctx.fillStyle = "white";
  ctx.font = `700 ${Math.max(18, size * 0.36)}px Inter, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(initials || "U", x + size / 2, y + size / 2);
  ctx.textBaseline = "alphabetic";
};

export const composeGreetingImage = async ({ templateUrl, userName, profileUrl }) => {
  const background = await loadImage(templateUrl);
  let avatar = null;
  try {
    avatar = await loadImage(profileUrl || "/default-avatar.svg");
  } catch (_error) {
    avatar = null;
  }

  const canvas = document.createElement("canvas");
  canvas.width = background.width;
  canvas.height = background.height;
  const ctx = canvas.getContext("2d");

  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);

  const avatarSize = Math.max(80, canvas.width * 0.16);
  const padding = canvas.width * 0.04;
  const avatarX = padding;
  const avatarY = padding;

  if (avatar) {
    // Clip avatar into a circular frame.
    ctx.save();
    ctx.beginPath();
    ctx.arc(
      avatarX + avatarSize / 2,
      avatarY + avatarSize / 2,
      avatarSize / 2,
      0,
      Math.PI * 2
    );
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatar, avatarX, avatarY, avatarSize, avatarSize);
    ctx.restore();
  } else {
    drawAvatarFallback(ctx, { x: avatarX, y: avatarY, size: avatarSize, userName });
  }

  ctx.strokeStyle = "white";
  ctx.lineWidth = avatarSize * 0.04;
  ctx.beginPath();
  ctx.arc(
    avatarX + avatarSize / 2,
    avatarY + avatarSize / 2,
    avatarSize / 2,
    0,
    Math.PI * 2
  );
  ctx.stroke();

  const text = userName || "Your Name";
  const fontSize = Math.max(28, canvas.width * 0.055);
  ctx.font = `700 ${fontSize}px Inter, Arial, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.strokeStyle = "rgba(0,0,0,0.5)";
  ctx.lineWidth = Math.max(2, canvas.width * 0.006);
  const textX = canvas.width / 2;
  const textY = padding + fontSize;
  ctx.strokeText(text, textX, textY);
  ctx.fillText(text, textX, textY);

  return canvas.toDataURL("image/png");
};
