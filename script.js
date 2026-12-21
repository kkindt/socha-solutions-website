/*
 * Socha Solutions site script.
 *
 * CONTACT_EMAIL: the address the contact form sends to (it opens the visitor's
 * email app with the message filled in). The previous site only had template
 * placeholder contact details, so this must be set before launch.
 */
const CONTACT_EMAIL = ""; // TODO: set the real inbox, e.g. "name@yourdomain.com"

document.documentElement.classList.add("js");

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Sticky header shadow
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
const setNav = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
};
toggle.addEventListener("click", () => setNav(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

// Highlight the nav link for the section in view
const links = [...document.querySelectorAll('.site-nav ul a[href^="#"]')];
const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => spy.observe(s));

  // Reveal on scroll
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        reveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + "ms";
    reveal.observe(el);
  });
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
}

// Contact form: validate, then open the visitor's email app with the message
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

const showError = (input, message) => {
  const field = input.closest(".field");
  field.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  let err = field.querySelector(".error");
  if (!err) {
    err = document.createElement("p");
    err.className = "error";
    err.id = input.id + "-error";
    field.appendChild(err);
    input.setAttribute("aria-describedby", err.id);
  }
  err.textContent = message;
};
const clearError = (input) => {
  const field = input.closest(".field");
  field.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
  field.querySelector(".error")?.remove();
  input.removeAttribute("aria-describedby");
};
form.querySelectorAll("input, textarea").forEach((el) => el.addEventListener("input", () => clearError(el)));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  status.textContent = "";
  status.className = "form-status";

  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;
  let firstInvalid = null;

  [name, email, message].forEach(clearError);
  if (!name.value.trim()) { showError(name, "Please enter your name."); firstInvalid ??= name; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { showError(email, "Please enter a valid email address."); firstInvalid ??= email; }
  if (!message.value.trim()) { showError(message, "Please tell us a little about what you need."); firstInvalid ??= message; }
  if (firstInvalid) { firstInvalid.focus(); return; }

  if (!CONTACT_EMAIL) {
    status.textContent = "Sorry, our contact form isn't available yet. Please check back soon.";
    status.classList.add("err");
    return;
  }

  const company = form.elements.company.value.trim();
  const service = form.elements.service.value;
  const subject = `Website inquiry: ${service}`;
  const body = [
    `Name: ${name.value.trim()}`,
    `Email: ${email.value.trim()}`,
    company ? `Company: ${company}` : null,
    `Interested in: ${service}`,
    "",
    message.value.trim(),
  ].filter((line) => line !== null).join("\n");

  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app. Just press send and we'll be in touch.";
  status.classList.add("ok");
});
