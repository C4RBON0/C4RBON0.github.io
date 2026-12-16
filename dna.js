(() => {
  const svgNS = "http://www.w3.org/2000/svg";
  const bases = ["A", "C", "G", "T"];
  const complement = { A: "T", T: "A", C: "G", G: "C" };

  const config = {
    rows: 27,
    rowHeight: 20,
    radius: 72,
    step: 0.38,
    speed: 0.55,
    mutationMin: 1800,
    mutationMax: 4200,
    mutationFlash: 1200,
  };

  const container = document.querySelector("#dna");
  if (!container) {
    return;
  }

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const width = container.clientWidth || 280;
  const height = container.clientHeight || 540;
  const top = (height - (config.rows - 1) * config.rowHeight) / 2;
  const center = width / 2;

  const svg = createSvg();
  const backbones = [createBackbone(svg), createBackbone(svg)];
  const pairs = createPairs();
  const glyph = measureGlyph(pairs[0].a);

  createRungs();

  paint(0);

  if (!reducedMotion) {
    startRotation();
    scheduleMutation();
  }

  function createSvg() {
    const element = document.createElementNS(svgNS, "svg");

    element.setAttribute("class", "dna-lines");
    element.setAttribute("viewBox", `0 0 ${width} ${height}`);
    element.setAttribute("preserveAspectRatio", "none");
    element.setAttribute("aria-hidden", "true");

    container.appendChild(element);

    return element;
  }

  function createBackbone(parent) {
    const element = document.createElementNS(svgNS, "polyline");

    element.setAttribute("class", "dna-backbone");
    parent.appendChild(element);

    return element;
  }

  function createPairs() {
    const list = [];

    for (let row = 0; row < config.rows; row += 1) {
      const base = randomBase();
      const y = top + row * config.rowHeight;

      list.push({
        row,
        base,
        y,
        a: createChar(container, base, y),
        b: createChar(container, complement[base], y),
      });
    }

    return list;
  }

  function createRungs() {
    for (const pair of pairs) {
      pair.lineY = pair.y + glyph.halfHeight;
      pair.rung = createRung(svg, pair.lineY);
    }
  }

  function createChar(parent, letter, y) {
    const span = document.createElement("span");

    span.className = "dna-char";
    span.textContent = letter;
    span.style.top = `${y}px`;
    span.style.left = `${center}px`;

    parent.appendChild(span);

    return span;
  }

  function createRung(parent, y) {
    const line = document.createElementNS(svgNS, "line");

    line.setAttribute("class", "dna-rung");
    line.setAttribute("x1", center);
    line.setAttribute("x2", center);
    line.setAttribute("y1", y);
    line.setAttribute("y2", y);

    parent.appendChild(line);

    return line;
  }

  function measureGlyph(el) {
    const rect = el.getBoundingClientRect();

    return {
      inset: rect.width ? rect.width / 2 : 4.5,
      halfHeight: rect.height ? rect.height / 2 : 7.6,
    };
  }

  function paint(rotation) {
    const pointsA = [];
    const pointsB = [];

    for (const pair of pairs) {
      const angle = pair.row * config.step + rotation;
      const depth = Math.sin(angle);
      const nearness = (depth + 1) / 2;
      const x = Math.cos(angle) * config.radius;

      place(pair.a, x, nearness, depth);
      place(pair.b, -x, 1 - nearness, -depth);

      pointsA.push(`${(center + x).toFixed(1)},${pair.lineY}`);
      pointsB.push(`${(center - x).toFixed(1)},${pair.lineY}`);

      const half = Math.abs(x);

      if (half > glyph.inset) {
        pair.rung.setAttribute("x1", (center - half + glyph.inset).toFixed(1));
        pair.rung.setAttribute("x2", (center + half - glyph.inset).toFixed(1));
      } else {
        pair.rung.setAttribute("x1", center);
        pair.rung.setAttribute("x2", center);
      }
    }

    backbones[0].setAttribute("points", pointsA.join(" "));
    backbones[1].setAttribute("points", pointsB.join(" "));
  }

  function place(el, x, nearness, depth) {
    const scale = 0.72 + nearness * 0.4;
    const fade = 0.22 + nearness * 0.78;

    el.style.transform = `translate(${x.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
    el.style.opacity = fade.toFixed(3);
    el.style.zIndex = String(Math.round(depth * 100) + 100);
  }

  function startRotation() {
    let rotation = 0;
    let previous = performance.now();

    function frame(now) {
      const seconds = Math.min(now - previous, 50) / 1000;

      previous = now;
      rotation += seconds * config.speed;
      paint(rotation);

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  function scheduleMutation() {
    const delay =
      config.mutationMin +
      Math.random() * (config.mutationMax - config.mutationMin);

    window.setTimeout(() => {
      mutate();
      scheduleMutation();
    }, delay);
  }

  function mutate() {
    const pair = pairs[Math.floor(Math.random() * pairs.length)];
    let base = randomBase();

    while (base === pair.base) {
      base = randomBase();
    }

    pair.base = base;
    pair.a.textContent = base;
    pair.b.textContent = complement[base];

    flash(pair.a);
    flash(pair.b);
    flash(pair.rung);
  }

  function flash(el) {
    el.classList.add("is-mutated");

    window.setTimeout(() => {
      el.classList.remove("is-mutated");
    }, config.mutationFlash);
  }

  function randomBase() {
    return bases[Math.floor(Math.random() * bases.length)];
  }
})();
