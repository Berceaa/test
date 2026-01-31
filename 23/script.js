function toggleNavbar(collapseID) {
  const el = document.getElementById(collapseID);
  el.classList.toggle("hidden");
  el.classList.toggle("block");
}

document.getElementById("year").textContent = new Date().getFullYear();

AOS.init({
  delay: 200,
  duration: 1200,
  once: false,
});

// Demo contact
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  note.textContent = "✅ Mesaj trimis (demo).";
  note.style.fontWeight = "800";
});
