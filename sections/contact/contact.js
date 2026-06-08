// sections/contact/contact.js
function initContactSection() {
  const contactSection = document.getElementById("contact");
  if (!contactSection) return;

  // Mouse glow effect for cards
  contactSection.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

// Automatically initialize if this script is loaded dynamically
if (document.readyState === "complete" || document.readyState === "interactive") {
    initContactSection();
} else {
    document.addEventListener("DOMContentLoaded", initContactSection);
}
