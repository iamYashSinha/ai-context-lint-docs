import { writeFileSync } from "node:fs";
let seed = 61;
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 96" preserveAspectRatio="none" shape-rendering="crispEdges">';
function box(x, y, w, h, c) {
  svg +=
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" fill="' +
    c +
    '"/>';
}
function tree(x, y, h, c, hi) {
  for (let i = 0; i < h - 3; i += 2) {
    let w = Math.floor(i * 0.23 + (i % Math.ceil(h / 3)) * 0.28);
    box(x - w, y - h + i, w * 2 + 1, 2, c);
    if (w > 2) box(x - w, y - h + i, Math.ceil(w * 0.6), 2, hi);
  }
  box(x - 1, y - 4, 3, 5, c);
}
for (let [layer, c, hi] of [
  [0, "#d9dafa", "#ecedff"],
  [1, "#c0c4f6", "#d4d6ff"],
  [2, "#999fed", "#b6bcff"],
  [3, "#706ed6", "#9491ed"],
]) {
  let noise = 0;
  for (let x = 0; x < 480; x += 2) {
    let edge = Math.pow(Math.abs(x - 240) / 240, 3),
      right = Math.max(0, (x - 270) / 210);
    noise = 0.84 * noise + rand() * 2.2 - 1.1;
    let y = Math.round(
      74 +
        layer * 7 -
        edge * (27 - layer * 4) -
        right * 11 +
        Math.sin(x / 30 + layer * 2) * 6 +
        Math.sin(x / 13 + layer) * 3 +
        noise,
    );
    if (layer === 0)
      y -= Math.round(
        12 * (1 - Math.abs(x - 395) / 48 > 0 ? 1 - Math.abs(x - 395) / 48 : 0),
      );
    box(x, y, 2, 110 - y, c);
    if (layer > 0 && rand() < 0.19)
      tree(x, y + 3, Math.round(4 + rand() * 6 + edge * layer * 6), c, hi);
    if (layer === 3 && rand() < 0.55) box(x, y, 2, 2, hi);
  }
}
for (let [x, h] of [
  [1, 50],
  [14, 33],
  [29, 19],
  [448, 27],
  [460, 43],
  [475, 64],
])
  tree(x, 99, h, "#5147ab", "#7266d3");
for (let i = 0; i < 100; i++) {
  let x = Math.floor(rand() * 480),
    y = 94 - Math.floor(rand() * Math.pow(Math.abs(x - 240) / 240, 3) * 14);
  if (x < 80 || x > 415) box(x, y, 1, 1, i % 2 ? "#ffbe91" : "#f6e5ff");
}
writeFileSync("dist/terrain.svg", svg + "</svg>");
