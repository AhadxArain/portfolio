// sections/tech/tech.js

function initTechSection() {
  const techSection = document.getElementById("tech");

  if (!techSection) return;

  if (techSection.dataset.techInitialized === "true") return;
  techSection.dataset.techInitialized = "true";

  const pipelineContainer = document.getElementById("pipeline-container");
  const svg = document.getElementById("pipeline-svg");
  const pipesGroup = document.getElementById("pipes-group");
  const particlesGroup = document.getElementById("particles-group");

  if (!pipelineContainer || !svg || !pipesGroup || !particlesGroup) return;

  // Entrance animation
  const techObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        setTimeout(() => {
          const p02 = document.getElementById("tech-panel-02");
          if (p02) p02.classList.add("revealed");
        }, 100);

        setTimeout(() => {
          const p01 = document.getElementById("tech-panel-01");
          if (p01) p01.classList.add("revealed");
        }, 350);

        setTimeout(() => {
          const p03 = document.getElementById("tech-panel-03");
          if (p03) p03.classList.add("revealed");
        }, 500);

        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 },
  );

  techObserver.observe(techSection);

  const nextFrame = () =>
    new Promise((resolve) => requestAnimationFrame(resolve));

  const waitForStableLayout = async () => {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch (_) { }
    }

    await nextFrame();
    await nextFrame();
  };

  const getPoint = (el, side, containerRect) => {
    const rect = el.getBoundingClientRect();

    const x = side === "left" ? rect.left : rect.right;
    const y = rect.top + rect.height / 2;

    return {
      x: x - containerRect.left,
      y: y - containerRect.top,
    };
  };

  const drawParticle = ({ pathId, color, delay = "0s", duration = "3s" }) => {
    const particle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    particle.setAttribute("r", "2");
    particle.setAttribute("fill", color);

    const animate = document.createElementNS("http://www.w3.org/2000/svg", "animateMotion");
    animate.setAttribute("dur", duration);
    animate.setAttribute("repeatCount", "indefinite");
    animate.setAttribute("begin", delay);

    const mpath = document.createElementNS("http://www.w3.org/2000/svg", "mpath");
    mpath.setAttribute("href", `#${pathId}`);

    animate.appendChild(mpath);
    particle.appendChild(animate);
    particlesGroup.appendChild(particle);
  };

  const drawStaticDot = ({ x, y, color }) => {
    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("cx", x);
    dot.setAttribute("cy", y);
    dot.setAttribute("r", "3");
    dot.setAttribute("fill", color);
    dot.setAttribute("filter", `drop-shadow(0 0 8px ${color})`);
    pipesGroup.appendChild(dot);
  };

  const drawPath = ({ id, d, stroke = "#2a2a2a", width = "2", dash = null }) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");

    path.setAttribute("id", id);
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", stroke);
    path.setAttribute("stroke-width", width);
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");

    if (dash) {
      path.setAttribute("stroke-dasharray", dash);
    }

    pipesGroup.appendChild(path);
  };

  const drawMobileConnector = ({ fromEl, toEl, side, pathId, color, containerRect }) => {
    if (!fromEl || !toEl) return;

    const fromRect = fromEl.getBoundingClientRect();
    const toRect = toEl.getBoundingClientRect();

    const fromCenterX = fromRect.left + fromRect.width / 2 - containerRect.left;
    const fromBottomY = fromRect.bottom - containerRect.top;

    const toCenterX = toRect.left + toRect.width / 2 - containerRect.left;
    const toTopY = toRect.top - containerRect.top;

    const sideX =
      side === "left"
        ? fromRect.left - containerRect.left - 24
        : fromRect.right - containerRect.left + 24;

    const startY = fromBottomY + 2;
    const firstBendY = fromBottomY + 16;
    const secondBendY = toTopY - 16;
    const endY = toTopY - 2;

    const pathD = [
      `M ${fromCenterX} ${startY}`,
      `L ${fromCenterX} ${firstBendY}`,
      `L ${sideX} ${firstBendY}`,
      `L ${sideX} ${secondBendY}`,
      `L ${toCenterX} ${secondBendY}`,
      `L ${toCenterX} ${endY}`,
    ].join(" ");

    drawPath({
      id: pathId,
      d: pathD,
      stroke: "rgba(255, 107, 0, 0.55)",
      width: "1.5",
      dash: "3,5",
    });

    drawStaticDot({ x: fromCenterX, y: startY, color });
    drawStaticDot({ x: toCenterX, y: endY, color });

    for (let i = 0; i < 2; i++) {
      drawParticle({
        pathId,
        color,
        delay: `-${i * 1.4}s`,
        duration: "3.2s",
      });
    }
  };

  const drawPipeline = () => {
    const containerRect = pipelineContainer.getBoundingClientRect();

    if (containerRect.width <= 0 || containerRect.height <= 0) return;

    pipesGroup.innerHTML = "";
    particlesGroup.innerHTML = "";

    const leftNodes = Array.from(document.querySelectorAll(".pipeline-left-node"));
    const centerNodes = Array.from(document.querySelectorAll(".pipeline-center-node"));
    const rightNodes = Array.from(document.querySelectorAll(".pipeline-right-node"));

    if (!leftNodes.length || !centerNodes.length || !rightNodes.length) return;

    svg.setAttribute("viewBox", `0 0 ${containerRect.width} ${containerRect.height}`);
    svg.setAttribute("preserveAspectRatio", "none");

    const isMobile = window.innerWidth < 768;

    if (isMobile) {
      drawMobileConnector({
        fromEl: leftNodes[leftNodes.length - 1],
        toEl: centerNodes[0],
        side: "left",
        pathId: "mobile-frontend-to-automation",
        color: "#ff6b00",
        containerRect,
      });

      drawMobileConnector({
        fromEl: centerNodes[centerNodes.length - 1],
        toEl: rightNodes[0],
        side: "right",
        pathId: "mobile-automation-to-output",
        color: "#f59e0b",
        containerRect,
      });

      return;
    }

    let index = 0;

    leftNodes.forEach((nodeA) => {
      centerNodes.forEach((nodeB) => {
        const ptA = getPoint(nodeA, "right", containerRect);
        const ptB = getPoint(nodeB, "left", containerRect);

        const dx = Math.abs(ptB.x - ptA.x) * 0.5;

        const pathD = `M ${ptA.x} ${ptA.y} C ${ptA.x + dx} ${ptA.y}, ${ptB.x - dx} ${ptB.y}, ${ptB.x} ${ptB.y}`;
        const pathId = `l2c-${index}`;

        drawPath({
          id: pathId,
          d: pathD,
          stroke: "#2a2a2a",
          width: "2",
        });

        for (let i = 0; i < 3; i++) {
          drawParticle({
            pathId,
            color: "#FF6B00",
            delay: `${i * 1.0}s`,
            duration: "3s",
          });
        }

        index++;
      });
    });

    index = 0;

    centerNodes.forEach((nodeA) => {
      rightNodes.forEach((nodeB) => {
        const ptA = getPoint(nodeA, "right", containerRect);
        const ptB = getPoint(nodeB, "left", containerRect);

        const dx = Math.abs(ptB.x - ptA.x) * 0.5;

        const pathD = `M ${ptA.x} ${ptA.y} C ${ptA.x + dx} ${ptA.y}, ${ptB.x - dx} ${ptB.y}, ${ptB.x} ${ptB.y}`;
        const pathId = `c2r-${index}`;

        drawPath({
          id: pathId,
          d: pathD,
          stroke: "#2a2a2a",
          width: "2",
        });

        for (let i = 0; i < 3; i++) {
          drawParticle({
            pathId,
            color: "#FF6B00",
            delay: `${i * 1.0}s`,
            duration: "3s",
          });
        }

        index++;
      });
    });
  };

  let drawRaf = null;

  const scheduleDrawPipeline = () => {
    if (drawRaf) cancelAnimationFrame(drawRaf);

    drawRaf = requestAnimationFrame(() => {
      drawRaf = requestAnimationFrame(() => {
        drawPipeline();
      });
    });
  };

  const bootDrawPipeline = async () => {
    await waitForStableLayout();
    scheduleDrawPipeline();

    // Small safety redraws for late font/layout settling
    setTimeout(scheduleDrawPipeline, 250);
    setTimeout(scheduleDrawPipeline, 800);
  };

  bootDrawPipeline();

  window.addEventListener("load", bootDrawPipeline, { once: true });
  window.addEventListener("resize", scheduleDrawPipeline, { passive: true });
  window.addEventListener("app:layout-ready", bootDrawPipeline);

  if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(() => {
      scheduleDrawPipeline();
    });

    resizeObserver.observe(pipelineContainer);

    document
      .querySelectorAll(".pipeline-node, #pipeline-container > .grid")
      .forEach((el) => resizeObserver.observe(el));
  }
}

window.initTechSection = initTechSection;

if (document.readyState === "complete" || document.readyState === "interactive") {
  initTechSection();
} else {
  document.addEventListener("DOMContentLoaded", initTechSection);
}