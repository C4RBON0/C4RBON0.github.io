(() => {
  const lines = [
    "Ángel Cervera Ronda",
    "Software Engineer",
    "Bioinformatics MSc",
  ];

  const typeDelay = 80;
  const deleteDelay = 40;
  const holdDelay = 2000;
  const nextDelay = 300;

  const target = document.getElementById("typed");
  if (!target) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.textContent = lines[0];
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const text = lines[lineIndex];
    target.textContent = text.slice(0, charIndex);

    let delay;

    if (!deleting && charIndex < text.length) {
      charIndex += 1;
      delay = typeDelay;
    } else if (!deleting) {
      deleting = true;
      delay = holdDelay;
    } else if (charIndex > 0) {
      charIndex -= 1;
      delay = deleteDelay;
    } else {
      deleting = false;
      lineIndex = (lineIndex + 1) % lines.length;
      delay = nextDelay;
    }

    window.setTimeout(tick, delay);
  }

  tick();
})();
