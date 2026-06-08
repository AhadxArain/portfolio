// scripts/loader.js

async function loadSection(sectionName, containerId) {
  try {
    const response = await fetch(`sections/${sectionName}/${sectionName}.html`);
    if (!response.ok) throw new Error(`Failed to load ${sectionName}.html`);
    const html = await response.text();
    document.getElementById(containerId).innerHTML = html;

    // Load CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `sections/${sectionName}/${sectionName}.css`;
    document.head.appendChild(link);

    // Load JS
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `sections/${sectionName}/${sectionName}.js`;
      script.onload = () => resolve();
      script.onerror = () => resolve(); // Not all sections might have JS
      document.body.appendChild(script);
    });
  } catch (error) {
    console.error(`Error loading section ${sectionName}:`, error);
  }
}

async function loadAllSections() {
  const sections = [
    { name: 'header', id: 'header-root' },
    { name: 'hero', id: 'hero-root' },
    { name: 'about', id: 'about-root' },
    { name: 'credentials', id: 'credentials-root' },
    { name: 'work', id: 'work-root' },
    { name: 'tech', id: 'tech-root' },
    { name: 'workflow', id: 'workflow-root' },
    { name: 'contact', id: 'contact-root' },
    { name: 'footer', id: 'footer-root' }
  ];

  for (const section of sections) {
    const container = document.getElementById(section.id);
    if (container) {
      await loadSection(section.name, section.id);
    }
  }

  // Dispatch an event so main.js knows all sections are loaded
  document.dispatchEvent(new Event('sectionsLoaded'));
}

document.addEventListener('DOMContentLoaded', loadAllSections);
