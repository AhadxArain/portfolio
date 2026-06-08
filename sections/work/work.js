// sections/work/work.js
function initWorkSection() {
  const workSection = document.getElementById("work");
  if (!workSection) return;

  // Mouse glow effect for cards
  workSection.querySelectorAll(".glass-card").forEach((card) => {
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
    initWorkSection();
} else {
    document.addEventListener("DOMContentLoaded", initWorkSection);
}
