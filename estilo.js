swatches.push(
  "#321f31",
  "#733825",
  "#a96432",
  "#e3a559",
  "#fbe3ac",
  "#fbf8ee",
  "#aad994",
  "#2a8463",
  "#52edea",
  "#084882",
  "#b0c4fa",
  "#fcaccd",
);
const dyes = [
  "",
  "#2c1f24",
  "#683c2d",
  "#a9552d",
  "#dc9150",
  "#f7c96b",
  "#ffe2ae",
  "#b9364f",
  "#ff79b9",
  "#9763cc",
  "#6681e5",
  "#2cb7aa",
];
const dyeNames = [
  "Natural",
  "Preto",
  "Castanho",
  "Ruivo",
  "Mel",
  "Dourado",
  "Loiro",
  "Cereja",
  "Rosa",
  "Lilás",
  "Azul",
  "Turquesa",
];
const moods = [
  "Automática",
  "Sorriso",
  "Piscadinha",
  "Gargalhada",
  "Encantada",
  "Radiante",
];
wardrobe.push("Cor do cabelo", "Expressões");
styles.push([], dyeNames, moods);
styles[6].push(
  "Cachos",
  "Chanel",
  "Rabo alto",
  "Afro",
  "Trança lateral",
  "Coque alto",
);
function mixHair(i) {
  if (!i) return ["#412119", "#75402b", "#ad6940", "#713a25", "#3f2016"];
  const rgb = [1, 3, 5].map((j) => parseInt(dyes[i].slice(j, j + 2), 16));
  return [0.48, 0.85, 1.24, 0.83, 0.5].map(
    (k) =>
      "rgb(" + rgb.map((x) => Math.min(255, Math.round(x * k))).join(",") + ")",
  );
}
function tintHead(i, id) {
  if (!i) return "";
  const rgb = [1, 3, 5].map((j) => parseInt(dyes[i].slice(j, j + 2), 16) / 255);
  const values = rgb
    .map((v) => [v * 0.88, v * 0.98, v * 0.28, 0, v * 0.38].join(" "))
    .join(" ");
  return `<defs><clipPath id="${id}bangs"><path d="M10 47V0H87V44L78 52L75 49L72 61L69 43L62 46L59 39L59 46L55 42L53 46L48 39L49 46L44 41L45 46L37 45L30 48L26 60L24 48L17 52Z"/></clipPath><filter id="${id}dye" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="${values} 0 0 0 1 0"/></filter></defs><image href="face.png" width="100" height="93" clip-path="url(#${id}bangs)" filter="url(#${id}dye)"/>`;
}
function moreHair(h, c, b) {
  const curl = (x, y, s) =>
    e(x, y, s, s, c) +
    line(
      "M" +
        (x - s * 0.66) +
        " " +
        y +
        "q0 -" +
        s * 0.7 +
        " " +
        s * 0.64 +
        " -" +
        s * 0.63,
      "#fff3",
      0.8,
    );
  if (h === 6)
    return both(
      Array.from({ length: 11 }, (_, i) =>
        curl(16 + Math.cos(i * 3) * 5, 28 + i * 7, 10),
      ).join(""),
    );
  if (h === 7) return both(p("M50 8Q5 0 12 53Q17 73 9 79Q30 89 50 73Z", c));
  if (h === 8)
    return (
      p("M51 8Q83 -26 92 21Q95 54 111 73Q74 65 80 38Q77 13 54 19Z", c) +
      bow(66, 6, b, 0.94)
    );
  if (h === 9)
    return (
      e(50, 40, 50, 47, c) +
      Array.from({ length: 20 }, (_, i) =>
        curl(50 + 46 * Math.cos(i * 0.314), 39 + 43 * Math.sin(i * 0.314), 12),
      ).join("")
    );
  if (h === 10)
    return (
      Array.from({ length: 9 }, (_, i) =>
        e(82 + 3 * Math.sin(i * 2), 49 + i * 8, 10 - i * 0.5, 10, c),
      ).join("") + bow(82, 115, b, 0.7)
    );
  if (h === 11)
    return (
      e(50, 1, 22, 18, c) +
      line("M33 0Q40 -21 63 -8", "#fff4", 1.1) +
      bow(50, 4, b, 0.95)
    );
  return "";
}
function smile(m, id) {
  const mood = m.look[10] || 1;
  const close = (x, y, light, shade) =>
    `<defs><radialGradient id="${id}lid${x}"><stop stop-color="${light}"/><stop offset=".74" stop-color="${shade}"/><stop offset="1" stop-color="${shade}" stop-opacity="0"/></radialGradient></defs><g stroke="none" transform="translate(${x} ${y}) rotate(-5)">${e(0, 0, 9.4, 4.8, "url(#" + id + "lid" + x + ")") + line("M-6 1Q-1 -3.6 5.8 1", "#512b20", 0.92) + line("M-5 .3l-1.7 -.15M5 .5l1.6 -.35", "#512b20", 0.56)}</g>`;
  const happy = close(39, 51.8, "#ffd4b1", "#f9b087");
  if (mood === 2) return happy;
  if (mood === 3) return happy + close(60, 49.8, "#db905d", "#c47b50");
  if (mood === 4) return close(60, 49.8, "#db905d", "#c47b50");
  return "";
}
let reactionTimer;
function react() {
  if (state.look[10]) return;
  state.reaction = 2 + (((state.reaction || 0) - 1 + 4) % 4);
  clearTimeout(reactionTimer);
  reactionTimer = setTimeout(() => {
    let el = document.querySelector(".doll");
    if (el && !state.look[10]) {
      let v = el.querySelector("svg").getAttribute("viewBox");
      el.innerHTML = styled(state, v);
    }
  }, 1900);
}
function reactionModel() {
  if (state.look[10] || !state.reaction || part === 10) return state;
  const m = { ...state, look: [...state.look] };
  m.look[10] = state.reaction;
  return m;
}
wardrobe[7] = "Chapéus";
styles[7].push(
  "Boné de sol",
  "Boina",
  "Pescador",
  "Viseira",
  "Caubói",
  "Gorro de Natal",
);
wardrobe.push("Acessórios");
styles.push([
  "Sem",
  "Fita",
  "Faixa",
  "Nó de laço",
  "Presilhas",
  "Estrelinhas",
  "Flores",
  "Orelhinhas",
  "Coroa",
  "Borboleta",
  "Lenço",
  "Pérolas",
]);
function headwear(type, c, fabric, hair) {
  const crown = fabric("M13 32C14 -19 86 -20 87 32Q51 19 13 32Z", c);
  const band = fabric("M13 27Q50 12 87 27L86 34Q50 21 14 34Z", c);
  const visor = fabric(
    "M14 30Q39 17 79 25Q90 26 92 31Q90 35 77 33Q51 26 14 32Z",
    c,
  );
  const topStitch =
    '<g stroke-dasharray="1.3 1.4">' +
    line("M20 27Q48 16 83 26M49 -4Q57 5 56 20", "#fffd", 0.77) +
    "</g>";
  const brim = fabric(
    "M14 23Q46 14 86 23C123 38 108 41 80 35Q50 25 17 36Q-18 42 14 23Z",
    c,
  );
  const hat = [
    "",
    crown + visor + topStitch + e(48, -5.8, 3, 1.3, c) + flower(56, 11, 0.64),
    fabric("M16 29Q16 3 31 -3H70Q84 2 85 30Z", "#f6cb88") +
      band +
      brim +
      flower(24, 24, 0.93),
    fabric("M16 42C17 -15 81 -15 84 42C76 -6 26 -6 16 42Z", c) +
      flower(24, 18, 1),
    crown +
      e(51, -9, 8, 8, c) +
      r(13, 22, 74, 12, c, 4) +
      repeatArt(13, (j) =>
        line("M" + (16 + 5.5 * j) + " 24l1 8", "#fff7", 0.7),
      ),
    shift(28, 12, 1, bow(0, 0, c, 1.24), -29),
    crown +
      topStitch +
      fabric("M83 28Q60 19 21 26Q6 27 7 32Q10 36 25 33Q62 25 83 28Z", c) +
      shift(35, 12, 0.42, symbolArt(4)),
    fabric("M15 29Q-4 15 22 2C61 -18 94 -3 86 21Q41 13 15 29Z", c) +
      line("M20 26Q51 14 82 21", w, 1) +
      r(52, -10, 4, 8, c, 1) +
      flower(74, 14, 0.64),
    fabric("M17 24L23 2Q53 -9 76 1L84 23Z", c) +
      brim +
      line("M17 20Q50 12 82 20", "#fff9", 1.2),
    band + visor,
    fabric("M16 29L21 -5Q32 -8 50 -1Q68 -10 77 -4L85 29Z", c) +
      fabric("M2 13Q20 28 50 21Q85 28 98 13Q97 43 62 31Q7 43 2 13Z", c) +
      shift(49, 25, 0.42, symbolArt(4)),
    fabric("M13 29Q19 -20 69 -14Q97 -9 96 23L78 9L84 29Z", c) +
      r(11, 21, 77, 12, w, 6) +
      e(95, 24, 7, 7, w),
  ][type];
  return (
    '<g transform="rotate(-4 50 33) translate(0 ' +
    (hair === 9 ? "-2" : "0") +
    ')">' +
    ([1, 6, 9].includes(type)
      ? '<g transform="translate(7 3) scale(.86 .83)">' + hat + "</g>"
      : hat) +
    "</g>"
  );
}
function hairDecoration(i, c, hat) {
  if (!i) return "";
  const arc = p("M15 43C19 -10 77 -12 85 41Q74 3 52 7Q28 7 15 43Z", c);
  const side = shift(23, 24, 0.8, bow(0, 0, c, 0.87), -28);
  const detail = [
    "",
    arc +
      shift(
        22,
        22,
        1,
        p("M0 0L-8 20L-1 16L3 5L6 23L11 20L4 0Z", c) + bow(1, 0, c, 0.8),
      ),
    p("M14 42Q20 -18 68 1Q81 9 86 39Q78 9 49 11Q27 14 14 42Z", c) +
      line("M23 17Q46 -6 74 14", "#fff8", 1.1),
    arc + shift(66, 8, 1, bow(0, 0, c, 1), 20),
    both(shift(24, 32, 0.87, r(-7, -2, 14, 4, c, 2) + line("M-4 -1H4"), -37)),
    shift(26, 26, 0.32, symbolArt(4)) + shift(19, 35, 0.25, symbolArt(4)),
    arc +
      repeatArt(7, (j) =>
        shift(
          18 + j * 10.6,
          8 + 2.3 * (j - 3) ** 2,
          0.52,
          flower(0, 0, 1).replaceAll("white", j % 2 ? c : "#fff7d9"),
        ),
      ),
    arc +
      both(
        p("M18 22L13 -7Q34 -6 39 8Z", c) + p("M21 13L18 -1L30 5Z", "#ffc9ce"),
      ),
    p("M29 13L23 -6L39 1L50 -12L61 1L77 -6L71 13Z", gold) + e(50, 4, 4, 4, c),
    shift(72, 25, 2.3, bothWings(c), 26) + e(72, 25, 0.92, 2, gold),
    p("M14 40Q17 -17 68 4L81 27Q45 11 14 40", c) + side + flower(45, 13, 0.55),
    repeatArt(13, (j) =>
      e(16.5 + j * 5.6, 5 + 0.86 * (j - 6) ** 2, 2.1, 2.1, c),
    ),
  ][i];
  return (
    '<g transform="rotate(-4 50 33)">' +
    (hat && ![3, 5, 9].includes(hat)
      ? shift(3, hat === 11 ? 20 : 14, 0.93, detail)
      : detail) +
    "</g>"
  );
}
