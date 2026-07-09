// 🚀 1. Motor Inercial de Scroll Suave (Estilo Lenis Engine do Vídeo)
const lenis = new Lenis({
  duration: 1.4,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  orientation: "vertical",
});
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Elementos estruturais do DOM
const track = document.getElementById("track");
const cards = track.querySelectorAll(".card");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsWrap = document.getElementById("dots");

// Gerador dinâmico de Paginação Inercial por Dots
cards.forEach((_, i) => {
  const dot = document.createElement("div");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.addEventListener("click", () => {
    track.scrollTo({
      left: cards[i].offsetLeft - 48,
      behavior: "smooth",
    });
  });
  dotsWrap.appendChild(dot);
});
const dots = dotsWrap.querySelectorAll(".dot");

function scrollByCard(dir) {
  const cardWidth = cards[0].getBoundingClientRect().width + 32;
  track.scrollBy({ left: dir * cardWidth, behavior: "smooth" });
}
prevBtn.addEventListener("click", () => scrollByCard(-1));
nextBtn.addEventListener("click", () => scrollByCard(1));

// 🚀 2. Sistema de Auto-Drift contínuo por proximidade nas bordas
const edgeLeft = document.getElementById("edgeLeft");
const edgeRight = document.getElementById("edgeRight");
let autoScrollDir = 0;
let autoScrollRAF = null;

function autoScrollStep() {
  if (autoScrollDir !== 0) {
    track.scrollLeft += autoScrollDir * 8; // Velocidade inercial contínua
    autoScrollRAF = requestAnimationFrame(autoScrollStep);
  }
}
function startAutoScroll(dir) {
  autoScrollDir = dir;
  if (!autoScrollRAF) autoScrollRAF = requestAnimationFrame(autoScrollStep);
}
function stopAutoScroll() {
  autoScrollDir = 0;
  if (autoScrollRAF) {
    cancelAnimationFrame(autoScrollRAF);
    autoScrollRAF = null;
  }
}
edgeLeft.addEventListener("mouseenter", () => startAutoScroll(-1));
edgeLeft.addEventListener("mouseleave", stopAutoScroll);
edgeRight.addEventListener("mouseenter", () => startAutoScroll(1));
edgeRight.addEventListener("mouseleave", stopAutoScroll);

// Observador de scroll para sincronizar os Dots ativos em tempo real
let ticking = false;
track.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      let closest = 0;
      let closestDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - 48 - track.scrollLeft);
        if (dist < closestDist) {
          closestDist = dist;
          closest = i;
        }
      });
      dots.forEach((d, i) => d.classList.toggle("active", i === closest));
      ticking = false;
    });
  },
  { passive: true },
);

// ==========================================
// 🔥 RECURSOS SUPREMED DESIGNER (Mecanismo do Vídeo aw.mp4)
// ==========================================

// ⚡ A) Custom Cursor de Fluidez Física Reativa
const customCursor = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");

if (window.innerWidth >= 768) {
  customCursor.style.display = "flex";
  window.addEventListener(
    "mousemove",
    (e) => {
      gsap.to(customCursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power2.out",
      });
    },
    { passive: true },
  );
}

// ⚡ B) Física de Movimento 3D Tilt nos Cards + Dynamic Spotlight
document.querySelectorAll(".card").forEach((card) => {
  const spotlight = card.querySelector(".card-spotlight");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    // Efeito de inclinação 3D vetorial ao passar o mouse
    gsap.to(card, {
      rotateX: -y * 14,
      rotateY: x * 14,
      transformPerspective: 1000,
      duration: 0.3,
      ease: "power2.out",
    });

    // Atualiza a posição do holofote de luz neon interna
    if (spotlight) {
      spotlight.style.background = `radial-gradient(280px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(59, 130, 246, 0.18), transparent 80%)`;
    }
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  // Eventos para expandir o cursor customizado ao tocar o card
  card.addEventListener("mouseenter", () => {
    gsap.to(customCursor, {
      width: 80,
      height: 80,
      backgroundColor: "#3b82f6",
      color: "#fff",
      duration: 0.3,
    });
    cursorLabel.innerText = "VER";
    cursorLabel.style.opacity = "1";
  });
  card.addEventListener("mouseleave", () => {
    gsap.to(customCursor, {
      width: 10,
      height: 10,
      backgroundColor: "#fff",
      duration: 0.3,
    });
    cursorLabel.innerText = "";
    cursorLabel.style.opacity = "0";
  });
});

// ⚡ C) Efeito Cinematográfico Apple-Reveal de Texto Fragmentado
window.addEventListener("DOMContentLoaded", () => {
  // Preparação do Título
  const titleEl = document.getElementById("reveal-title");
  const titleText = titleEl.innerText;
  titleEl.innerHTML = titleText
    .split(" ")
    .map((word) => `<span class="char-mask"><span>${word}</span></span>`)
    .join(" ");

  // Timeline de Entrada Premium
  const tl = gsap.timeline();
  tl.from("#reveal-eyebrow", {
    opacity: 0,
    y: 15,
    duration: 0.8,
    ease: "power3.out",
  })
    .to(
      ".char-mask span",
      {
        transform: "translateY(0%)",
        duration: 1,
        stagger: 0.08,
        ease: "power4.out",
      },
      "-=0.5",
    )
    .from(
      "#reveal-sub",
      { opacity: 0, y: 15, duration: 0.8, ease: "power3.out" },
      "-=0.6",
    )
    .from(
      ".divider",
      { width: 0, duration: 0.8, ease: "power2.inOut" },
      "-=0.4",
    )
    .from(
      "#track .card",
      {
        opacity: 0,
        x: 60,
        scale: 0.95,
        duration: 1.2,
        stagger: 0.08,
        ease: "power4.out",
      },
      "-=0.6",
    );

  // ⚡ D) Efeito ScrollTrigger para surgimento dinâmico do Grid Inferior
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll(".grid-card-anim").forEach((gridCard) => {
    gsap.from(gridCard, {
      scrollTrigger: {
        trigger: gridCard,
        start: "top 90%",
        toggleActions: "play none none none",
      },
      opacity: 0,
      y: 40,
      scale: 0.97,
      duration: 0.8,
      ease: "power3.out",
    });
  });

  // ⚡ E) Animação flutuante orgânica de fundo para as Orbs de Luz Neon
  gsap.to(".orb-1", {
    x: "30vw",
    y: "15vh",
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.to(".orb-2", {
    x: "-20vw",
    y: "-25vh",
    duration: 16,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
});
