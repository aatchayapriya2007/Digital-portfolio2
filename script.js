// Update year in footer

document.getElementById("year").textContent = new Date().getFullYear();

// Simple form handler (demo)

const form = document.getElementById("contactForm");

form.addEventListener("submit", e => {

  e.preventDefault();

  alert("Form submitted! (demo only)");

  form.reset();

});