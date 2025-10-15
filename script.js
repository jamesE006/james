// Simple scroll animation for sections
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    } else {
      section.classList.remove("show");
    }
  });
});

// Contact form submission (basic alert)
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  alert("Message sent successfully!");
});
