// Typing animation
const texts = ["Computer Science Engineering Student", "Full Stack Developer", "Data Science Enthusiast", "Competitive Programmer"];
let ti = 0, ci = 0, deleting = false;
const typedEl = document.getElementById("typed-text");

function type() {
  const current = texts[ti];
  typedEl.textContent = deleting ? current.substring(0, ci--) : current.substring(0, ci++);
  if (!deleting && ci > current.length) { deleting = true; setTimeout(type, 1200); return; }
  if (deleting && ci < 0) { deleting = false; ti = (ti + 1) % texts.length; }
  setTimeout(type, deleting ? 50 : 80);
}
type();

// Scroll fade-in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.15 });
document.querySelectorAll(".fade-section").forEach(s => observer.observe(s));

// Active nav on scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
  navLinks.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) a.classList.add("active");
  });

  // Back to top
  const btn = document.getElementById("back-to-top");
  btn.style.display = window.scrollY > 400 ? "flex" : "none";
});

// Back to top
document.getElementById("back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Dark/light toggle
const toggle = document.getElementById("theme-toggle");
const icon = toggle.querySelector("i");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  icon.className = document.body.classList.contains("dark-mode") ? "fas fa-sun" : "fas fa-moon";
});
