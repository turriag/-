document.addEventListener("DOMContentLoaded", () => {
  const specialDate = new Date(2026, 1, 20, 19, 0, 0); // 20 febrero 2026, 7:00 pm

  function updateCounter() {
    const now = new Date();
    let diff = now - specialDate;

    if (diff < 0) diff = 0;

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / (60 * 60 * 24));
    const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    const daysEl = document.getElementById("days");
    const hoursEl = document.getElementById("hours");
    const minutesEl = document.getElementById("minutes");
    const secondsEl = document.getElementById("seconds");

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  const revealBtn = document.getElementById("revealBtn");
  const secretNote = document.getElementById("secretNote");

  if (revealBtn && secretNote) {
    revealBtn.addEventListener("click", () => {
      const visible = secretNote.classList.contains("show");

      if (visible) {
        secretNote.classList.remove("show");
        revealBtn.textContent = "Toca aquí 💛";
      } else {
        secretNote.classList.add("show");
        revealBtn.textContent = "Ocultar mensaje 💛";
      }
    });
  }

  function createFloatingItems(containerId, amount, baseDuration, className) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < amount; i++) {
      const item = document.createElement("div");
      item.className = `float-item ${className}`;

      item.style.left = `${Math.random() * 100}%`;
      item.style.animationDuration = `${baseDuration + Math.random() * 8}s`;
      item.style.animationDelay = `${-Math.random() * 12}s`;

      if (className === "float-heart") {
        item.style.width = `${12 + Math.random() * 12}px`;
        item.style.height = item.style.width;
        item.style.opacity = `${0.08 + Math.random() * 0.12}`;
      } else {
        item.style.width = `${10 + Math.random() * 14}px`;
        item.style.height = `${16 + Math.random() * 20}px`;
        item.style.opacity = `${0.14 + Math.random() * 0.18}`;
      }

      container.appendChild(item);
    }
  }

  function crearBrillos() {
    const container = document.querySelector(".sparkles");
    if (!container) return;

    container.innerHTML = "";

    for (let i = 0; i < 8; i++) {
      const span = document.createElement("span");

      span.style.left = `${30 + Math.random() * 40}%`;
      span.style.top = `${20 + Math.random() * 55}%`;
      span.style.animationDelay = `${Math.random() * 3}s`;
      span.style.animationDuration = `${3 + Math.random() * 2}s`;

      container.appendChild(span);
    }
  }

  createFloatingItems("floatingHearts", 6, 14, "float-heart");
  createFloatingItems("floatingPetals", 18, 11, "float-petal");
  crearBrillos();

  const lockScreen = document.getElementById("lockScreen");
  const secretCode = document.getElementById("secretCode");
  const unlockBtn = document.getElementById("unlockBtn");
  const errorMsg = document.getElementById("errorMsg");

  function unlockPage() {
    if (!secretCode || !lockScreen) return;

    const code = secretCode.value.trim();

    if (code === "20") {
      lockScreen.classList.add("hidden");

      setTimeout(() => {
        document.querySelector(".page").classList.add("visible");

        const title = document.querySelector(".title");
        if (title) {
          title.classList.add("reveal");
        }
      }, 300);
    } else {
      if (errorMsg) {
        errorMsg.textContent = "No es ese número... pista: fue un día muy especial 💛";
      }
      secretCode.value = "";
      secretCode.focus();
    }
  }

  if (unlockBtn) {
    unlockBtn.addEventListener("click", unlockPage);
  }

  if (secretCode) {
    secretCode.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        unlockPage();
      }
    });
  }
});