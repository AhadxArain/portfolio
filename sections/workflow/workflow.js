// sections/workflow/workflow.js

function initWorkflowSection() {
    const terminal = document.querySelector("[data-process-terminal]");

    if (!terminal) return;

    if (terminal.dataset.workflowInitialized === "true") return;
    terminal.dataset.workflowInitialized = "true";

    const stepsData = [
        {
            command: "> 01_discover.sh",
            title: "● Mapping your operations",
            body: [
                "We audit your current workflows, identify manual bottlenecks, and",
                "define exactly what automation success looks like for your business.",
            ],
            status: "[STATUS: COMPLETE ✓]",
        },
        {
            command: "> 02_architect.sh",
            title: "● Designing the system",
            body: [
                "I map every data flow, AI decision point, and integration layer",
                "before writing a single line of code. You see the blueprint first.",
            ],
            status: "[STATUS: COMPLETE ✓]",
        },
        {
            command: "> 03_build.sh",
            title: "● Shipping in fast cycles",
            body: [
                "I build in visible increments — working components, not a big reveal",
                "at the end. Most systems are live within 2–4 weeks.",
            ],
            status: "[STATUS: COMPLETE ✓]",
        },
        {
            command: "> 04_handover.sh",
            title: "● Transferring full ownership",
            body: [
                "Full documentation, a live walkthrough, and optionally a monthly",
                "retainer. You own everything — code, workflows, credentials.",
            ],
            status: "[STATUS: COMPLETE ✓]",
        },
    ];

    const readyData = {
        command: "> system_ready.sh",
        title: "● All systems operational. Ready to deploy.",
    };

    const stepEls = Array.from(document.querySelectorAll("[data-process-step]"));
    const separatorEls = Array.from(document.querySelectorAll("[data-process-separator]"));
    const readyEl = document.querySelector("[data-process-ready]");
    const terminalBody = terminal.querySelector(".process-terminal-body");

    let hasStarted = false;
    let isRunning = false;

    const wait = (ms) =>
        new Promise((resolve) => {
            setTimeout(resolve, ms);
        });

    const scrollTerminalToBottom = () => {
        if (!terminalBody) return;
        terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    const escapeHTML = (value) =>
        String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");

    const clearLine = (el) => {
        if (!el) return;
        el.innerHTML = "";
    };

    const typeLine = async (el, text, speed) => {
        if (!el) return;

        let current = "";
        el.innerHTML = "";
        scrollTerminalToBottom();

        for (let i = 0; i < text.length; i++) {
            current += text[i];
            el.innerHTML = `${escapeHTML(current)}<span class="cursor">|</span>`;
            scrollTerminalToBottom();
            await wait(speed);
        }

        el.textContent = text;
        scrollTerminalToBottom();
    };

    const blinkPause = async (el, text, duration = 400) => {
        if (!el) return;

        el.innerHTML = `${escapeHTML(text)}<span class="cursor">|</span>`;
        scrollTerminalToBottom();

        await wait(duration);

        el.textContent = text;
        scrollTerminalToBottom();
    };

    const showBodyLines = async (container, lines) => {
        if (!container) return;

        container.innerHTML = "";

        const isMobile = window.innerWidth < 768;

        if (isMobile) {
            const lineEl = document.createElement("div");
            lineEl.className = "process-body-line";
            lineEl.textContent = lines.join(" ");

            container.appendChild(lineEl);

            await wait(150);

            lineEl.classList.add("is-visible");
            scrollTerminalToBottom();
            return;
        }

        for (const line of lines) {
            const lineEl = document.createElement("div");
            lineEl.className = "process-body-line";
            lineEl.textContent = line;

            container.appendChild(lineEl);

            await wait(150);

            lineEl.classList.add("is-visible");
            scrollTerminalToBottom();
        }
    };

    const resetStep = (stepEl) => {
        if (!stepEl) return;

        const commandEl = stepEl.querySelector(".process-command");
        const titleEl = stepEl.querySelector(".process-title-line");
        const bodyEl = stepEl.querySelector(".process-body-lines");
        const statusEl = stepEl.querySelector(".process-status");

        clearLine(commandEl);
        clearLine(titleEl);

        if (bodyEl) bodyEl.innerHTML = "";

        if (statusEl) {
            statusEl.textContent = "";
            statusEl.classList.remove("is-visible");
        }

        stepEl.classList.remove("is-active", "is-complete");
    };

    const resetReadyLine = () => {
        if (!readyEl) return;

        const commandEl = readyEl.querySelector(".process-command");
        const titleEl = readyEl.querySelector(".process-title-line");

        clearLine(commandEl);
        clearLine(titleEl);

        readyEl.classList.remove("is-active", "is-complete");
    };

    const runStep = async (index) => {
        const stepEl = stepEls[index];
        const data = stepsData[index];

        if (!stepEl || !data) return;

        resetStep(stepEl);

        const commandEl = stepEl.querySelector(".process-command");
        const titleEl = stepEl.querySelector(".process-title-line");
        const bodyEl = stepEl.querySelector(".process-body-lines");
        const statusEl = stepEl.querySelector(".process-status");

        stepEl.classList.add("is-active");
        scrollTerminalToBottom();

        await typeLine(commandEl, data.command, 40);

        await wait(300);

        await blinkPause(commandEl, data.command, 400);

        await typeLine(titleEl, data.title, 30);

        await showBodyLines(bodyEl, data.body);

        await wait(200);

        if (statusEl) {
            statusEl.textContent = data.status;
            statusEl.classList.add("is-visible");
            scrollTerminalToBottom();
        }

        await wait(400);

        stepEl.classList.remove("is-active");
        stepEl.classList.add("is-complete");
        scrollTerminalToBottom();

        if (separatorEls[index]) {
            separatorEls[index].classList.add("is-visible");
            scrollTerminalToBottom();
        }
    };

    const runReadyLine = async () => {
        if (!readyEl) return;

        const commandEl = readyEl.querySelector(".process-command");
        const titleEl = readyEl.querySelector(".process-title-line");

        readyEl.classList.add("is-active");
        scrollTerminalToBottom();

        await wait(250);

        await typeLine(commandEl, readyData.command, 40);

        await wait(300);

        await blinkPause(commandEl, readyData.command, 400);

        await typeLine(titleEl, readyData.title, 30);

        readyEl.classList.remove("is-active");
        readyEl.classList.add("is-complete");
        scrollTerminalToBottom();
    };

    const runSequence = async () => {
        if (isRunning) return;

        isRunning = true;

        for (let i = 0; i < stepEls.length; i++) {
            await runStep(i);
        }

        await runReadyLine();

        isRunning = false;
    };

    stepEls.forEach((stepEl) => resetStep(stepEl));

    separatorEls.forEach((separator) => {
        separator.classList.remove("is-visible");
    });

    resetReadyLine();

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting || hasStarted) return;

                hasStarted = true;
                runSequence();
            });
        },
        {
            threshold: 0.35,
            rootMargin: "0px 0px -8% 0px",
        },
    );

    observer.observe(terminal);
}

window.initWorkflowSection = initWorkflowSection;

if (document.readyState === "complete" || document.readyState === "interactive") {
    initWorkflowSection();
} else {
    document.addEventListener("DOMContentLoaded", initWorkflowSection);
}