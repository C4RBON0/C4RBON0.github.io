/*
 * Starter DNA renderer.
 *
 * This draws two complementary strands as ASCII characters. It is intentionally
 * static: rotation and mutation are the next milestone.
 *
 * The helix is two waves:
 *   x     = cos(angle) * radius   -> horizontal offset from the center
 *   depth = sin(angle)            -> -1 (back) ... +1 (front)
 *
 * The second strand is half a turn (PI radians) out of phase, so when one
 * strand is in front, the other is behind.
 */

const BASES = "ACGT";
const COMPLEMENT = { A: "T", T: "A", C: "G", G: "C" };

const ROWS = 30;
const RADIUS = 72;
const ROW_HEIGHT = 18;
const STEP = 0.42; // radians per row

const container = document.querySelector("#dna");

if (container) {
  // One base per row. The other strand is derived, never stored twice.
  const sequence = Array.from({ length: ROWS }, randomBase);

  for (let row = 0; row < ROWS; row += 1) {
    const base = sequence[row];
    drawBase(container, base, row, 0);
    drawBase(container, COMPLEMENT[base], row, Math.PI);
  }
}

function randomBase() {
  return BASES[Math.floor(Math.random() * BASES.length)];
}

function drawBase(parent, letter, row, phaseOffset) {
  const angle = row * STEP + phaseOffset;
  const x = Math.cos(angle) * RADIUS;
  const depth = Math.sin(angle); // -1 (back) ... +1 (front)
  const nearness = (depth + 1) / 2; // 0 (back) ... 1 (front)

  const span = document.createElement("span");
  span.className = "dna-char";
  span.textContent = letter;

  // CSS custom properties are read by .dna-char in styles.css.
  span.style.setProperty("--x", `${x.toFixed(2)}px`);
  span.style.setProperty("--y", `${row * ROW_HEIGHT}px`);
  span.style.setProperty("--scale", (0.72 + nearness * 0.38).toFixed(3));
  span.style.setProperty("--fade", (0.3 + nearness * 0.7).toFixed(3));
  span.style.setProperty("--z", String(Math.round(depth * 100)));

  parent.appendChild(span);
}
