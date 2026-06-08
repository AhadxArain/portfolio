// sections/credentials/credentials.js
function initCredentialsSection() {
  const timelineContainer = document.getElementById("timeline-container");
  if (timelineContainer) {
    const timelineData = [
      {
        title: "n8n Automation Certification",
        subtitle: "Issued by Tech 7 Institute",
        body: "",
        bullets: [],
        linkText: null,
        linkUrl: null,
      },
      {
        title: "BSCS Computer Science",
        subtitle: "Lahore Garrison University · 2025",
        body: "",
        bullets: [],
        linkText: null,
        linkUrl: null,
      },
      {
        title: "AI Automation Engineer",
        subtitle: "Grant Manpower Ltd · Present",
        body: "",
        bullets: [],
        linkText: null,
        linkUrl: null,
      },
      {
        title: "Universal PDF Extractor",
        subtitle: "n8n Community Node",
        body: "",
        linkText: "",
        linkUrl: "#",
        bullets: [],
      },
    ];

    const timelineBtns = document.querySelectorAll(".timeline-node-btn");
    const timelinePanel = document.getElementById("timeline-panel");
    const desktopPlaceholder = document.getElementById(
      "desktop-detail-placeholder",
    );
    const connector = document.getElementById("timeline-connector");

    const updateConnector = () => {
      const activeBtn = document.querySelector(".timeline-node-btn.active");
      const track = document.getElementById("timeline-track");

      if (!activeBtn || !connector || !timelinePanel) return;

      if (window.innerWidth < 768) {
        connector.style.left = "50%";
        connector.style.transform = "translateX(-50%) translateY(-100%)";

        timelinePanel.style.removeProperty("--timeline-panel-x");
        timelinePanel.style.removeProperty("--timeline-connector-x");
        return;
      }

      if (!track || !desktopPlaceholder) return;

      const btnRect = activeBtn.getBoundingClientRect();
      const placeholderRect = desktopPlaceholder.getBoundingClientRect();

      const rawX = btnRect.left - placeholderRect.left + btnRect.width / 2;
      const panelWidth = timelinePanel.getBoundingClientRect().width || 280;

      const minX = panelWidth / 2;
      const maxX = placeholderRect.width - panelWidth / 2;

      const panelX = Math.min(Math.max(rawX, minX), maxX);
      const connectorX = rawX - (panelX - panelWidth / 2);

      timelinePanel.style.setProperty("--timeline-panel-x", `${panelX}px`);
      timelinePanel.style.setProperty("--timeline-connector-x", `${connectorX}px`);
    };

    const selectTimelineNode = (index) => {
      const data = timelineData[index];
      if (!data) return;

      // 1. Transition panel out
      timelinePanel.classList.add("opacity-0", "translate-y-2");

      // 2. Toggle active button and dots
      timelineBtns.forEach((btn, i) => {
        const dot = btn.querySelector(".timeline-dot");
        if (i === index) {
          btn.classList.add("active");
          if (dot) dot.classList.add("active");
        } else {
          btn.classList.remove("active");
          if (dot) dot.classList.remove("active");
        }
      });

      setTimeout(() => {
        // 3. Update panel contents
        document.getElementById("timeline-panel-title").textContent =
          data.title;
        document.getElementById("timeline-panel-subtitle").textContent =
          data.subtitle;

        const bodyEl = document.getElementById("timeline-panel-body");
        if (data.body) {
          bodyEl.textContent = data.body;
          bodyEl.classList.remove("hidden");
        } else {
          bodyEl.textContent = "";
          bodyEl.classList.add("hidden");
        }

        const bulletsContainer = document.getElementById(
          "timeline-panel-bullets-container",
        );
        const bulletsEl = document.getElementById("timeline-panel-bullets");
        bulletsEl.innerHTML = "";
        if (data.bullets && data.bullets.length > 0) {
          data.bullets.forEach((bullet) => {
            const li = document.createElement("li");
            li.className = "flex items-start gap-2.5";
            li.innerHTML = `<span class="text-[#FF6B00] font-bold select-none leading-[1.6]">·</span><span class="leading-relaxed text-[#aaa]">${bullet}</span>`;
            bulletsEl.appendChild(li);
          });
          bulletsContainer.classList.remove("hidden");
        } else {
          bulletsContainer.classList.add("hidden");
        }

        const linkEl = document.getElementById("timeline-panel-link");
        if (data.linkText && data.linkUrl) {
          linkEl.href = data.linkUrl;
          linkEl.innerHTML = `${data.linkText} <span class="material-symbols-outlined text-lg">arrow_forward</span>`;
          linkEl.classList.remove("hidden");
        } else {
          linkEl.classList.add("hidden");
        }

        // 4. Relocate panel container if on mobile
        if (window.innerWidth < 768) {
          // Find mobile-panel-container for active node index
          const activeWrapper = document.querySelector(
            `.timeline-node-wrapper[data-node-index="${index}"]`,
          );
          const mobilePanelContainer = activeWrapper
            ? activeWrapper.querySelector(".mobile-panel-container")
            : null;
          if (mobilePanelContainer) {
            // Hide all other mobile panel containers
            document
              .querySelectorAll(".mobile-panel-container")
              .forEach((c) => {
                c.classList.add("hidden");
              });
            mobilePanelContainer.appendChild(timelinePanel);
            mobilePanelContainer.classList.remove("hidden");
          }
        } else {
          // Relocate back to desktop placeholder
          if (
            desktopPlaceholder &&
            !desktopPlaceholder.contains(timelinePanel)
          ) {
            desktopPlaceholder.appendChild(timelinePanel);
          }
        }

        // 5. Update connector line placement
        updateConnector();

        // 6. Transition panel back in
        timelinePanel.classList.remove("opacity-0", "translate-y-2");
      }, 150);
    };

    timelineBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.dataset.node);
        selectTimelineNode(index);
      });
    });

    // Handle initial state and responsiveness
    window.addEventListener("resize", () => {
      const activeBtn = document.querySelector(".timeline-node-btn.active");
      if (activeBtn) {
        const index = parseInt(activeBtn.dataset.node);
        // Re-run placement to move panel between inline (mobile) and bottom (desktop)
        if (window.innerWidth < 768) {
          const activeWrapper = document.querySelector(
            `.timeline-node-wrapper[data-node-index="${index}"]`,
          );
          const mobilePanelContainer = activeWrapper
            ? activeWrapper.querySelector(".mobile-panel-container")
            : null;
          if (
            mobilePanelContainer &&
            !mobilePanelContainer.contains(timelinePanel)
          ) {
            document
              .querySelectorAll(".mobile-panel-container")
              .forEach((c) => c.classList.add("hidden"));
            mobilePanelContainer.appendChild(timelinePanel);
            mobilePanelContainer.classList.remove("hidden");
          }
        } else {
          if (
            desktopPlaceholder &&
            !desktopPlaceholder.contains(timelinePanel)
          ) {
            desktopPlaceholder.appendChild(timelinePanel);
          }
        }
      }
      updateConnector();
    });

    // Run initial positioning
    setTimeout(() => {
      // Start with node 0 active
      const activeBtn = document.querySelector(".timeline-node-btn.active");
      if (activeBtn) {
        const index = parseInt(activeBtn.dataset.node);
        selectTimelineNode(index);
      }
    }, 100);
  }
}

// Automatically initialize if this script is loaded dynamically
if (document.readyState === "complete" || document.readyState === "interactive") {
  initCredentialsSection();
} else {
  document.addEventListener("DOMContentLoaded", initCredentialsSection);
}
