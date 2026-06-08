// script.js
// Global app boot only.
// Section-specific logic must stay inside sections/*/*.js files.

(function () {
  let booted = false;

  const nextFrame = () =>
    new Promise((resolve) => requestAnimationFrame(resolve));

  const waitForFonts = async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (_) { }
    }
  };

  const waitForImages = async () => {
    const images = Array.from(document.images || []);

    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();

        return new Promise((resolve) => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        });
      }),
    );
  };

  const waitForStableLayout = async () => {
    await waitForFonts();
    await waitForImages();

    // Two frames allow CSS, Tailwind classes, injected sections,
    // image dimensions, and browser layout to settle.
    await nextFrame();
    await nextFrame();
  };

  const initSectionFunctions = () => {
    if (typeof window.initHeaderSection === "function") {
      window.initHeaderSection();
    }

    if (typeof window.initHeroSection === "function") {
      window.initHeroSection();
    }

    if (typeof window.initAboutSection === "function") {
      window.initAboutSection();
    }

    if (typeof window.initCredentialsSection === "function") {
      window.initCredentialsSection();
    }

    if (typeof window.initTechSection === "function") {
      window.initTechSection();
    }

    if (typeof window.initWorkSection === "function") {
      window.initWorkSection();
    }

    if (typeof window.initWorkflowSection === "function") {
      window.initWorkflowSection();
    }

    if (typeof window.initContactSection === "function") {
      window.initContactSection();
    }

    if (typeof window.initFooterSection === "function") {
      window.initFooterSection();
    }
  };

  window.bootPortfolioApp = async function bootPortfolioApp() {
    if (booted) return;
    booted = true;

    initSectionFunctions();

    await waitForStableLayout();

    document.body.classList.add("page-loaded");


    // Tell layout-dependent sections to recalculate.
    window.dispatchEvent(new CustomEvent("app:layout-ready"));
    window.dispatchEvent(new Event("resize"));
  };

  if (document.readyState === "complete") {
    window.bootPortfolioApp();
  } else {
    window.addEventListener("load", window.bootPortfolioApp, { once: true });
  }

  // Re-init sections after loader.js finishes injecting all HTML
  document.addEventListener("sectionsLoaded", () => {
    initSectionFunctions();
  });
})();