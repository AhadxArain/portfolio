// sections/about/about.js

function initAboutSection() {
  const aboutSection = document.getElementById("about");

  if (!aboutSection) return;

  if (aboutSection.dataset.aboutInitialized === "true") return;
  aboutSection.dataset.aboutInitialized = "true";

  const statNumbers = aboutSection.querySelectorAll(".stat-number");

  const animateStatNumber = (element) => {
    const target = Number(element.dataset.target || 0);
    const suffix = element.dataset.suffix || "";
    const duration = 1600;
    const startTime = performance.now();

    const updateNumber = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easedProgress * target);

      element.textContent = `${currentValue}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(updateNumber);
  };

  if (statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          statNumbers.forEach((stat) => {
            if (stat.dataset.animated === "true") return;

            stat.dataset.animated = "true";
            animateStatNumber(stat);
          });

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.35,
      },
    );

    statsObserver.observe(aboutSection);
  }
}

window.initAboutSection = initAboutSection;

if (document.readyState === "complete" || document.readyState === "interactive") {
  initAboutSection();
} else {
  document.addEventListener("DOMContentLoaded", initAboutSection);
}