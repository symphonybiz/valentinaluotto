const sectionLinks = document.querySelectorAll('.nav-list a[href^="#"], .hero a[href^="#"]');
let highlightedHeading;
let highlightFrame = 0;

for (const link of sectionLinks) {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const section = document.getElementById(link.hash.slice(1));
    const heading = section?.querySelector('h2');
    if (!heading) {
      return;
    }

    highlightedHeading?.classList.remove('section-arrival');
    cancelAnimationFrame(highlightFrame);

    // Let the browser follow the anchor and paint before starting the highlight.
    highlightFrame = requestAnimationFrame(() => {
      highlightFrame = requestAnimationFrame(() => {
        heading.classList.add('section-arrival');
        highlightedHeading = heading;
      });
    });
  });
}
