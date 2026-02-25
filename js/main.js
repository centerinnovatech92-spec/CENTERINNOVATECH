// ================= LOADER =================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader?.classList.add("hide"), 1000);
});

// ================= SALUDO DINÁMICO =================
window.addEventListener("DOMContentLoaded", () => {
  const userGreeting = document.getElementById("userGreeting");
  if (userGreeting) {
    const hora = new Date().getHours();
    let saludo = "¡Buenas noches!";
    if (hora >= 6 && hora < 12) saludo = "¡Buenos días!";
    else if (hora >= 12 && hora < 18) saludo = "¡Buenas tardes!";
    userGreeting.textContent = saludo;
  }

  // ICONOS FLOTANTES animación
  const floating = document.querySelector(".floating-icons");
  if (floating) {
    floating.style.opacity = 0;
    floating.style.transform = "translateY(30px)";
    setTimeout(() => {
      floating.style.transition = "all 0.6s ease";
      floating.style.opacity = 1;
      floating.style.transform = "translateY(0)";
    }, 500);
  }
});

// ================= MENÚ HAMBURGUESA =================
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
hamburger?.addEventListener("click", () => {
  navMenu?.classList.toggle("show");
  hamburger.classList.toggle("active");
});

// ================= EFECTO 3D VIDEO (DESKTOP) =================
if (window.innerWidth > 768) {
  const videoContainer = document.querySelector('.about-video');
  const video = videoContainer?.querySelector('video');

  if (videoContainer && video) {
    videoContainer.addEventListener('mousemove', e => {
      const rect = videoContainer.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
      video.style.transform = `rotateY(${dx * 10}deg) rotateX(${-dy * 10}deg) scale(1.05)`;
    });
    videoContainer.addEventListener('mouseleave', () => {
      video.style.transform = 'rotateY(0) rotateX(0) scale(1)';
    });
  }
}

// ================= MODALES =================
const modales = [
  { btn: "btnQuienes", modal: "modalQuienes" },
  { btn: "btnServicios", modal: "modalServicios" },
  { btn: "btnGaleria", modal: "modalGaleria" },
];

modales.forEach(({ btn, modal }) => {
  const button = document.getElementById(btn);
  const modalEl = document.getElementById(modal);
  const closeBtn = modalEl?.querySelector(".close");

  button?.addEventListener("click", () => {
    modalEl.style.display = "block";
  });

  closeBtn?.addEventListener("click", () => {
    modalEl.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modalEl) modalEl.style.display = "none";
  });
});

// ================= MODAL LOGIN =================
const loginModal = document.getElementById("modalLogin");
const loginBtnModal = document.getElementById("btnLoginModal");
const loginClose = loginModal?.querySelector(".close");

// Abrir modal si se intenta adquirir servicio
const ticketLink = document.querySelector('a[href="ticket.html"]');
ticketLink?.addEventListener("click", (e) => {
  e.preventDefault();
  loginModal.style.display = "block";
});

// Cerrar login modal
loginClose?.addEventListener("click", () => loginModal.style.display = "none");

// Redirigir al login.html
loginBtnModal?.addEventListener("click", () => {
  window.location.href = "login.html";
});

// ================= FIN JS =================