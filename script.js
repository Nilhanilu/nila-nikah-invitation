
const opening = document.getElementById("opening");
const openButton = document.getElementById("openInvitation");
const music = document.getElementById("nikahMusic");

openButton.addEventListener("click", async () => {
  opening.classList.add("open");

  try {
    await music.play();
  } catch (error) {
    console.log("Music could not start:", error);
  }

  setTimeout(() => {
    opening.classList.add("hidden");
  }, 1800);
});

// Wedding countdown
const weddingDate = new Date("2027-01-17T11:30:00+05:30").getTime();

function updateCountdown() {
  const difference = weddingDate - Date.now();

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  document.getElementById("days").textContent =
    Math.floor(difference / 86400000);

  document.getElementById("hours").textContent =
    String(Math.floor((difference / 3600000) % 24)).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(Math.floor((difference / 60000) % 60)).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(Math.floor((difference / 1000) % 60)).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Scratch-to-reveal date
const canvas = document.getElementById("scratchCanvas");
const ctx = canvas.getContext("2d");

let isScratching = false;
let scratchFinished = false;

function setupScratchCard() {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;

  canvas.width = Math.round(rect.width * dpr);
  canvas.height = Math.round(rect.height * dpr);

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";

  const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
  gradient.addColorStop(0, "#d6b66f");
  gradient.addColorStop(0.5, "#f4dfaa");
  gradient.addColorStop(1, "#b68a43");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, rect.width, rect.height);

  // Decorative scratch-cover text
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#6a3d20";
  ctx.font = "bold 18px Georgia";
  ctx.fillText("A SPECIAL DAY AWAITS", rect.width / 2, rect.height / 2 - 20);

  ctx.font = "14px Georgia";
  ctx.fillText("SCRATCH HERE TO REVEAL", rect.width / 2, rect.height / 2 + 18);

  ctx.font = "27px Georgia";
  ctx.fillText("✦  ♡  ✦", rect.width / 2, rect.height / 2 + 65);

  // Fine decorative border
  ctx.strokeStyle = "rgba(105, 55, 20, 0.45)";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);

  ctx.globalCompositeOperation = "destination-out";
}

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();

  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function scratchAt(x, y) {
  if (scratchFinished) return;

  ctx.beginPath();
  ctx.arc(x, y, 23, 0, Math.PI * 2);
  ctx.fill();
}

function checkScratchProgress() {
  if (scratchFinished) return;

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  let transparentPixels = 0;
  let totalPixels = 0;

  // Sample pixels to estimate the scratched area
  for (let i = 3; i < data.length; i += 4 * 16) {
    totalPixels++;

    if (data[i] < 50) {
      transparentPixels++;
    }
  }

  const progress = transparentPixels / totalPixels;

  if (progress > 0.45) {
    scratchFinished = true;
    canvas.style.transition = "opacity 0.7s ease";
    canvas.style.opacity = "0";
    canvas.style.pointerEvents = "none";
  }
}

canvas.addEventListener("pointerdown", event => {
  if (scratchFinished) return;

  isScratching = true;
  canvas.setPointerCapture(event.pointerId);

  const point = getPosition(event);
  scratchAt(point.x, point.y);
});

canvas.addEventListener("pointermove", event => {
  if (!isScratching || scratchFinished) return;

  const point = getPosition(event);
  scratchAt(point.x, point.y);
});

canvas.addEventListener("pointerup", () => {
  if (!isScratching) return;

  isScratching = false;
  checkScratchProgress();
});

canvas.addEventListener("pointercancel", () => {
  isScratching = false;
});

setupScratchCard();


// WhatsApp sharing with the actual website link
document.getElementById("shareButton").addEventListener("click", () => {

  const websiteLink = window.location.href;

  const message =
    "Assalamu Alaikum! ❤️\n\n" +
    "With the blessings of Allah, we warmly invite you to the Nikah ceremony of\n\n" +
    "Nilha M.R & Muhammed Hashir K\n\n" +
    "📅 Date: 17 January 2027\n" +
    "⏰ Time: 11:30 AM\n" +
    "📍 Venue: Lions Community Hall, Kalamasshery\n\n" +
    "Please visit our digital Nikah invitation:\n" +
    websiteLink +
    "\n\nYour presence and duas mean a lot to us. ❤️";

  const whatsappURL =
    "https://wa.me/?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank");
});
