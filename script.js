// Initialize Lucide icons
lucide.createIcons();

// ---- Navbar scroll effect ----
const navbar = document.getElementById("navbar");
function updateNavbar() {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();

// ---- Mobile menu ----
const mobileMenu = document.getElementById("mobileMenu");
const mobileToggle = document.getElementById("mobileToggle");
const mobileClose = document.getElementById("mobileClose");
const mobileBackdrop = document.getElementById("mobileBackdrop");
const drawerLinks = document.querySelectorAll(
  ".drawer-nav a, .drawer-footer a",
);

function openMenu() {
  mobileMenu.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeMenu() {
  mobileMenu.classList.remove("open");
  document.body.style.overflow = "";
}

mobileToggle.addEventListener("click", openMenu);
mobileClose.addEventListener("click", closeMenu);
mobileBackdrop.addEventListener("click", closeMenu);
drawerLinks.forEach((link) => link.addEventListener("click", closeMenu));

// ---- Scroll fade-in (Intersection Observer) ----
const fadeEls = document.querySelectorAll(".fade-in");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "-60px 0px" },
);
fadeEls.forEach((el) => observer.observe(el));

// ---- Responsive form-row ----
function updateFormRow() {
  const row = document.querySelector(".form-row");
  if (row) {
    row.style.gridTemplateColumns =
      window.innerWidth < 640 ? "1fr" : "repeat(2, 1fr)";
  }
}
window.addEventListener("resize", updateFormRow);
updateFormRow();

// ---- Contact form ----
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const submitBtn = document.getElementById("submitBtn");
const submitText = document.getElementById("submitText");
const submitIcon = document.getElementById("submitIcon");
const resetBtn = document.getElementById("resetBtn");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();
  submitBtn.disabled = true;
  submitText.textContent = "Sending...";
  submitIcon.style.display = "none";
  // Create and show spinner
  const spinner = document.createElement("span");
  spinner.className = "btn-submit-spinner";
  submitBtn.insertBefore(spinner, submitBtn.firstChild);

  setTimeout(function () {
    contactForm.style.display = "none";
    formSuccess.classList.add("show");
    lucide.createIcons();
    // Reset button
    submitBtn.disabled = false;
    submitText.textContent = "Send Message";
    submitIcon.style.display = "";
    if (submitBtn.querySelector(".btn-submit-spinner"))
      submitBtn.removeChild(spinner);
  }, 1200);
});

resetBtn.addEventListener("click", function () {
  formSuccess.classList.remove("show");
  contactForm.style.display = "";
  contactForm.reset();
});
