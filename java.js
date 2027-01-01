// Kata sandi yang digunakan
const SECRET_PASSWORD = "Nazwa Thnznia Adelia 27 Oktober";

// Elemen DOM
const lockScreen = document.getElementById("lock-screen");
const mainContent = document.getElementById("main-content");
const unlockForm = document.getElementById("unlock-form");
const passwordInput = document.getElementById("password-input");
const errorMsg = document.getElementById("error-msg");
const lockAgainBtn = document.getElementById("lock-again-btn");
const flipCards = document.querySelectorAll(".flip-card");
const petCatBtn = document.getElementById("pet-cat-btn");
const petCounter = document.getElementById("pet-counter");
const floatingLayer = document.getElementById("floating-layer");

let spiritCount = 0;

// Cek kata sandi saat form dikirim
unlockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = passwordInput.value.trim();

  if (entered.toLowerCase() === SECRET_PASSWORD.toLowerCase()) {
    errorMsg.textContent = "";
    lockScreen.classList.add("hidden");
    mainContent.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
    spawnParticles(16);
  } else {
    errorMsg.textContent = "Kata sandi belum tepat, coba cek lagi ejaannya ya.";
    passwordInput.classList.remove("shake");
    void passwordInput.offsetWidth; // reset animasi
    passwordInput.classList.add("shake");
  }
});

// Tombol kunci kembali
lockAgainBtn.addEventListener("click", () => {
  mainContent.classList.add("hidden");
  lockScreen.classList.remove("hidden");
  passwordInput.value = "";
  errorMsg.textContent = "";
});

// Interaksi Flip Card (klik atau tekan Enter/Spasi)
flipCards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.classList.toggle("flipped");
    }
  });
});

// Tombol Elus Kucing & Kirim Ucapan Selamat
petCatBtn.addEventListener("click", () => {
  spiritCount += 1;
  petCounter.innerHTML = `Ucapan & semangat terkirim: <strong>${spiritCount}</strong> kali`;
  spawnParticles(8);
});

// Fungsi membuat efek ikon mengambang
function spawnParticles(amount) {
  const icons = ["🐾", "🎓", "🩺", "⭐", "🐱", "✨"];
  for (let i = 0; i < amount; i++) {
    const el = document.createElement("span");
    el.className = "float-item";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${8 + Math.random() * 84}vw`;
    el.style.animationDuration = `${1.6 + Math.random() * 1.1}s`;
    el.style.fontSize = `${1.2 + Math.random() * 0.9}rem`;
    floatingLayer.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 2800);
  }
}