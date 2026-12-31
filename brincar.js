const treats = [
  "Maçã",
  "Banana",
  "Laranja",
  "Melancia",
  "Uvas",
  "Morango",
  "Abacaxi",
  "Pera",
];
const holiday = [
  "Árvore",
  "Presentes",
  "Guirlanda",
  "Meia",
  "Boneco de neve",
  "Pisca-pisca",
  "Bola de Natal",
  "Vela",
];
const fruitPaint = [
  "#f64b56",
  "#ffdf38",
  "#ff9823",
  "#fa5966",
  "#9c5cd2",
  "#ed4261",
  "#ffd04f",
  "#bcd74e",
];
const sizes = [53, 21, 24, 19, 33, 26, 16, 17];
const powers = [
  ...sections.Eletros,
  ...sections.TVs,
  ...sections.Luminárias,
  "Árvore",
  "Pisca-pisca",
  "Vela",
];
function extra(n, c) {
  const pine = "#359669",
    red = "#ea4957",
    snow = "#fffaf2",
    aqua = "#b4ebff",
    metal = "#566384";
  const leaf =
    p("M60 26Q62 3 86 9Q79 26 60 26", pine) + line("M59 24L53 8", wood, 4);
  const star = p(
    "M60 3L64 12L74 13L66 20L68 30L60 25L51 30L53 20L46 13L56 12Z",
    gold,
  );
  const dots = (points) =>
    points.map(([x, y], i) => e(x, y, 4, 4, [red, gold, aqua][i % 3])).join("");
  const control =
    r(27, 9, 66, 82, c, 9) + r(33, 15, 29, 11, metal) + e(80, 20, 5, 5, gold);
  const fan =
    e(60, 42, 35, 35, snow) +
    '<g class="fanBlade">' +
    [0, 120, 240]
      .map(
        (t) =>
          '<g transform="rotate(' +
          t +
          ' 60 42)">' +
          p("M60 42Q27 19 53 15Q72 15 60 42", c) +
          "</g>",
      )
      .join("") +
    "</g>" +
    e(60, 42, 6, 6, metal);
  const drawings = {
    Maçã: () =>
      p("M60 25C10 0 18 102 60 88C100 105 112 3 60 25", c) +
      leaf +
      line("M36 47Q37 36 45 35", snow, 5),
    Banana: () =>
      p("M18 68Q74 85 84 18L94 16Q113 108 20 82Z", c) +
      line("M30 76Q81 88 89 33", "#bf7a27", 3) +
      r(82, 11, 13, 10, wood),
    Laranja: () =>
      e(60, 57, 36, 36, c) + leaf + line("M34 49Q36 37 47 34", snow, 4),
    Melancia: () =>
      p("M7 35H113C108 108 12 108 7 35", pine) +
      p("M13 35H107C99 96 21 96 13 35", snow) +
      p("M19 35H101C94 87 26 87 19 35", c) +
      [35, 47, 60, 73, 85]
        .map((x, i) => e(x, i % 2 ? 57 : 46, 2, 4, dark))
        .join(""),
    Uvas: () =>
      [
        [60, 79],
        [47, 61],
        [73, 61],
        [35, 40],
        [85, 40],
        [60, 38],
      ]
        .map(([x, y]) => e(x, y, 15, 15, c) + e(x - 4, y - 5, 3, 3, snow))
        .join("") + leaf,
    Morango: () =>
      p("M60 92C-31 11 54 21 60 22C124 10 96 72 60 92", c) +
      p("M59 21L40 7L42 21L27 27L51 30L60 41L70 30L93 24L70 20L78 7Z", pine) +
      [40, 53, 67, 80, 60]
        .map((x, i) =>
          e(x, i === 4 ? 71 : i === 0 || i === 3 ? 45 : 54, 2, 3, gold),
        )
        .join(""),
    Abacaxi: () =>
      p("M47 40L31 10L50 21L60 3L70 21L89 10L72 39Z", pine) +
      r(32, 31, 56, 63, c, 23) +
      line("M35 48L75 87M44 35L85 76M83 47L44 85M72 34L34 73", "#b16b34", 3),
    Pera: () =>
      p(
        "M48 29Q60 10 72 30C79 56 96 50 91 75C86 100 31 98 29 73C26 53 44 52 48 29",
        c,
      ) + leaf,
    Árvore: () =>
      r(53, 70, 14, 27, wood) +
      p("M60 12L28 47H39L19 65H33L10 86H110L87 65H101L81 47H92Z", pine) +
      line("M34 46Q58 63 86 46M25 68Q61 88 94 68", gold, 3) +
      dots([
        [53, 37],
        [72, 45],
        [43, 58],
        [71, 66],
        [54, 80],
        [84, 78],
      ]) +
      star +
      e(58, 57, 6, 6, c),
    Presentes: () =>
      r(10, 39, 60, 53, c) +
      r(6, 35, 68, 12, c) +
      r(33, 35, 13, 57, gold) +
      bow(40, 28, red, 1.5) +
      r(60, 56, 50, 37, pine) +
      r(57, 52, 56, 10, pine) +
      r(80, 52, 10, 40, snow) +
      bow(85, 48, gold),
    Guirlanda: () =>
      e(60, 50, 43, 43, pine) +
      e(60, 50, 25, 25, "none").replace('fill="none"', 'fill="#fff8e6"') +
      dots([
        [31, 33],
        [87, 35],
        [27, 56],
        [94, 56],
        [45, 81],
        [72, 82],
      ]) +
      bow(60, 18, c, 1.6),
    Meia: () =>
      p("M47 21H88L84 72Q83 86 54 91Q12 99 18 70Q20 55 47 59Z", c) +
      r(40, 11, 54, 20, snow) +
      flower(65, 51, 1.2),
    "Boneco de neve": () =>
      e(60, 69, 30, 26, snow) +
      e(60, 33, 22, 21, snow) +
      r(35, 47, 50, 10, c) +
      r(35, 15, 50, 8, dark) +
      r(42, 3, 36, 16, dark) +
      e(52, 33, 2, 2, dark) +
      e(67, 33, 2, 2, dark) +
      p("M60 37L81 42L59 42Z", "#ff983e") +
      e(60, 66, 3, 3, dark) +
      e(60, 80, 3, 3, dark),
    "Pisca-pisca": () =>
      line("M3 24Q60 83 117 24", pine, 4) +
      [12, 28, 44, 60, 76, 92, 108]
        .map((x, i) =>
          e(
            x,
            63 - Math.pow(x - 60, 2) / 110,
            6,
            10,
            [gold, c, red, aqua][i % 4],
          ),
        )
        .join(""),
    "Bola de Natal": () =>
      e(60, 13, 8, 10, "none") +
      r(49, 16, 22, 16, gold) +
      e(60, 59, 34, 34, c) +
      flower(60, 59, 1.8),
    Vela: () =>
      e(60, 87, 43, 10, pine) +
      r(42, 37, 36, 50, c) +
      p("M60 38Q38 30 61 3Q85 31 60 38", gold) +
      bow(60, 77, red),
    Lavadora: () =>
      control +
      e(60, 56, 26, 26, snow) +
      e(60, 56, 20, 20, metal) +
      '<g class="spinWash">' +
      p("M42 54Q54 45 77 56Q64 87 42 54", aqua) +
      "</g>",
    Ventilador: () => r(54, 53, 12, 39, metal) + r(29, 86, 62, 10, c) + fan,
    Liquidificador: () =>
      r(37, 65, 46, 30, c) +
      r(43, 72, 34, 12, dark) +
      e(60, 78, 4, 4, gold) +
      r(81, 24, 17, 31, w) +
      p("M31 16H88L78 66H42Z", aqua) +
      p("M38 38H82L76 62H44Z", "#ffac47") +
      r(28, 10, 64, 10, c),
    Microondas: () =>
      r(6, 23, 108, 65, c) +
      r(13, 30, 72, 51, metal) +
      line("M25 55L41 38M36 60L53 43", aqua, 3) +
      r(91, 32, 16, 13, dark) +
      e(99, 65, 8, 8, snow),
    Torradeira: () =>
      r(30, 17, 52, 43, wood) +
      r(36, 22, 40, 31, "#ffdfad") +
      r(15, 42, 89, 47, c, 15) +
      r(26, 53, 63, 7, dark) +
      e(80, 74, 7, 7, snow),
    Cafeteira: () =>
      r(24, 10, 72, 22, c) +
      r(79, 25, 16, 64, c) +
      r(24, 83, 76, 10, metal) +
      r(58, 48, 19, 24, wood) +
      r(32, 44, 35, 37, aqua) +
      r(35, 58, 29, 20, wood) +
      r(42, 30, 14, 9, metal),
    "Cadeira coração": () =>
      r(32, 62, 7, 34, wood) +
      r(81, 62, 7, 34, wood) +
      p("M60 67Q2 19 35 11Q51 4 60 25Q84 -4 96 19Q103 36 60 67", c) +
      r(23, 58, 74, 17, c) +
      flower(60, 36, 0.85),
    "Cadeira escolar": () =>
      r(31, 17, 7, 80, metal) +
      r(82, 17, 7, 80, metal) +
      r(25, 18, 70, 28, c) +
      r(23, 58, 74, 12, wood) +
      r(36, 26, 48, 8, w),
    "Cadeira de praia": () =>
      line("M20 95L92 44M93 94L21 50", wood, 6) +
      p("M31 14H89L96 61H24Z", c) +
      line("M46 17L42 59M61 17V59M76 17L80 59", snow, 6) +
      r(17, 58, 86, 9, wood),
  };
  return drawings[n] ? svg(drawings[n]()) : null;
}
const today = () => new Date().toLocaleDateString("pt-BR");
const actions = ["Bebi água", "Li o livro"];
const earned = (i) => state.daily?.[i] === today();
function habits() {
  modal(
    "<h2>Minha pausa • " +
      (state.points || 0) +
      " pontos</h2><p>Hora de beber água e ler um pouquinho de <i>Diário de Pilar na Amazônia</i>. Quando terminar, toque no que você fez.</p>" +
      actions
        .map(
          (a, i) =>
            "<button " +
            (earned(i) ? "disabled" : 'class="on" onclick="claim(' + i + ')"') +
            ">" +
            ["💧 ", "📖 "][i] +
            a +
            (earned(i) ? " ✓ Hoje" : " +10") +
            "</button>",
        )
        .join("") +
      "<p>Cada atividade vale pontos uma vez por dia.</p>" +
      dailyPanel() +
      btn("Voltar", "book.close()"),
  );
}
function claim(i) {
  if (earned(i)) return;
  state.daily ??= [];
  state.daily[i] = today();
  state.points = (state.points || 0) + 10;
  pop(950);
  draw();
  habits();
}
function remind() {
  if (
    !$("scene") ||
    book.open ||
    document.hidden ||
    $("pause") ||
    (earned(0) && earned(1))
  )
    return;
  const note = document.createElement("div");
  note.id = "pause";
  note.innerHTML =
    btn(
      (earned(0) ? "" : "💧 Beber água ") +
        (earned(1) ? "" : "📖 Ler o livro") +
        " • +10",
      "this.parentNode.remove();habits()",
      true,
    ) + btn("✕", "this.parentNode.remove()");
  document.body.append(note);
  setTimeout(() => note.remove(), 14000);
}
setInterval(remind, 20 * 60 * 1000);
function resume() {
  pop();
  tab = state.tab || 0;
  part = state.part || 0;
  draw();
  if (trail.active) runLevel(trail.level);
  else if (trip.pending) chapter(trip.step);
  setTimeout(remind, 1500);
}
function bonusMenu() {
  return (tab === 6 ? treats : holiday)
    .map((n, i) =>
      btn(
        extra(
          n,
          tab === 6 ? fruitPaint[i] : colors[[0, 1, 5, 5, 0, 1, 5, 6][i]],
        ) + n,
        "placeBonus(" + i + ")",
      ),
    )
    .join("");
}
function placeBonus(i) {
  let a = room().stuff,
    n = (tab === 6 ? treats : holiday)[i];
  a.push(
    item(
      n,
      [35, 67, 19, 81][a.length % 4],
      tab === 7 && [2, 5, 6].includes(i) ? 36 : 84,
      tab === 6 ? 16 : sizes[i],
      tab === 6 ? 0 : [0, 1, 5, 5, 0, 1, 5, 6][i],
    ),
  );
  sel = a.length - 1;
  award(4);
}
function flipPower(o) {
  if (streetLight.includes(o.n)) o.manualLight = !lightsOn(o);
  else o.on = !o.on;
}
function switchOn() {
  let o = room().stuff[sel];
  flipPower(o);
  pop();
  draw();
}
function interact(o) {
  if (library.includes(o.n)) return btn("Ler", "shelfAction()");
  if (screenBounds[o.n] && o.on)
    return btn("Desligar", "switchOn()") + btn("Canal", "channelUp()");
  if (powers.includes(o.n))
    return btn(lightsOn(o) ? "Desligar" : "Ligar", "switchOn()");
  if (edible(o.n)) return btn("Comer", "eat()");
  return "";
}
function eat() {
  let o = room().stuff[sel];
  if (!edible(o.n)) return;
  edit(0);
  pop(730);
  const doll = document.querySelector("[data-hero]");
  doll?.animate(
    [{ translate: "0 0" }, { translate: "0 -15px" }, { translate: "0 0" }],
    400,
  );
}
function navLabel(x, i) {
  return (
    '<span aria-hidden="true">' +
    [
      "🛋️",
      "🪴",
      "🧸",
      "👗",
      "🐾",
      "🏡",
      "🍎",
      "🎄",
      "🪁",
      "🎒",
      "🌻",
      "🛁",
      "🐠",
      "🍦",
    ][i] +
    "</span>" +
    x
  );
}
window.addEventListener("pagehide", () => {
  if (state.started) save();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && state.started) save();
});
