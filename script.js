// Tanggal jadian: 9 Februari 2025
const specialDate = new Date(2025, 1, 9);
const daysElement = document.getElementById("daysTogether");
function updateDays() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const days = Math.max(0, Math.floor((today - specialDate) / 86400000));
  daysElement.textContent = days.toLocaleString("id-ID");
}
updateDays();

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const hearts = document.querySelector(".floating-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > .5 ? "♡" : "✦";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 13) + "px";
  heart.style.animationDuration = (9 + Math.random() * 8) + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 18000);
}
setInterval(makeHeart, 1900);

const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause music";
      musicToggle.classList.add("playing");
    } catch (error) {
      musicLabel.textContent = "Add your song";
      alert("Tambahkan file lagu bernama lagu-kita.mp3 ke folder assets/music, lalu coba lagi.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play music";
    musicToggle.classList.remove("playing");
  }
});

const lightbox = document.getElementById("lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".memory-image img, .hero-photo-frame img").forEach(img => {
  img.addEventListener("click", () => {
    if (!img.complete || !img.naturalWidth) return;
    lightboxImage.src = img.src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });
