const canvas = document.getElementById("characterCanvas");
const ctx = canvas.getContext("2d");

function drawCharacterFace() {
  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2;
  const cy = h / 2;

  ctx.clearRect(0, 0, w, h);

  // Soft watercolor-like background for animation-inspired mood
  const bgGrad = ctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, "#dbeafe");
  bgGrad.addColorStop(0.55, "#e9d5ff");
  bgGrad.addColorStop(1, "#fde68a");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
  ctx.beginPath();
  ctx.arc(56, 42, 30, 0, Math.PI * 2);
  ctx.arc(180, 66, 42, 0, Math.PI * 2);
  ctx.fill();

  // Sweater
  ctx.fillStyle = "#5b6b8a";
  ctx.beginPath();
  ctx.ellipse(cx, h + 6, 94, 58, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // Neck
  ctx.fillStyle = "#f3c8a8";
  ctx.beginPath();
  ctx.roundRect(cx - 15, 131, 30, 24, 8);
  ctx.fill();

  // Face
  ctx.fillStyle = "#f7d2b5";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 4, 50, 57, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hair with soft rounded silhouette
  ctx.fillStyle = "#3a2f2b";
  ctx.beginPath();
  ctx.ellipse(cx, 80, 62, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx - 39, 103, 15, 22, -0.1, 0, Math.PI * 2);
  ctx.ellipse(cx + 40, 101, 15, 22, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - 54, 81);
  ctx.quadraticCurveTo(cx - 2, 60, cx + 49, 82);
  ctx.quadraticCurveTo(cx + 10, 79, cx - 50, 86);
  ctx.fill();

  // Eyes
  ctx.fillStyle = "#1f2937";
  ctx.beginPath();
  ctx.ellipse(cx - 18, 104, 7, 5.8, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 18, 104, 7, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx - 16, 102, 1.8, 0, Math.PI * 2);
  ctx.arc(cx + 20, 102, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = "#2f241f";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 30, 92);
  ctx.quadraticCurveTo(cx - 18, 88, cx - 8, 91);
  ctx.moveTo(cx + 8, 91);
  ctx.quadraticCurveTo(cx + 18, 88, cx + 30, 92);
  ctx.stroke();

  // Nose
  ctx.strokeStyle = "#d5a889";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx, 109);
  ctx.quadraticCurveTo(cx - 2, 116, cx + 2, 120);
  ctx.stroke();

  // Soft smile
  ctx.strokeStyle = "#b4536b";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(cx, 127, 11, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Blush
  ctx.fillStyle = "rgba(248, 113, 113, 0.28)";
  ctx.beginPath();
  ctx.ellipse(cx - 31, 120, 13, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 31, 120, 13, 7, 0, 0, Math.PI * 2);
  ctx.fill();
}

drawCharacterFace();
