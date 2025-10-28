// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// GSAP animations
gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-title", {opacity: 0, y: 50, duration: 1, delay: 0.2});
gsap.from(".hero-subtitle", {opacity: 0, y: 30, duration: 1, delay: 0.4});
gsap.from(".hero-image", {opacity: 0, x: 100, duration: 1.2, delay: 0.5});

gsap.utils.toArray(".section").forEach((sec) => {
  gsap.from(sec.querySelector("h1"), {
    scrollTrigger: { trigger: sec, start: "top 85%" },
    opacity: 0, y: 50, duration: 0.8
  });
  gsap.from(sec.querySelector(".section-info"), {
    scrollTrigger: { trigger: sec, start: "top 85%" },
    opacity: 0, y: 30, duration: 0.8, delay: 0.2
  });
});

// Portfolio hover animation
document.querySelectorAll(".portfolio-card").forEach(card => {
  card.addEventListener("mouseenter", () => gsap.to(card, {scale: 1.05, duration: 0.3}));
  card.addEventListener("mouseleave", () => gsap.to(card, {scale: 1, duration: 0.3}));
});
