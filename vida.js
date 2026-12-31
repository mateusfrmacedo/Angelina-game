const botany = [
  "Jade",
  "Maranta",
  "Calatéia",
  "Zamioculca",
  "Antúrio",
  "Begônia",
  "Lambari-roxo",
  "Costela mini",
  "Limoeiro",
  "Laranjeira",
  "Pimenteira",
  "Moranguinho",
  "Manjericão",
  "Alecrim",
  "Hortelã",
  "Flor-de-maio",
];
sections.Viveiro = botany;
families.splice(3, 0, "Viveiro");
lists[0].push(...botany);
const library = [
  "Estante",
  "Biblioteca",
  "Estante escolar",
  "Prateleira dupla",
  "Casinha",
  "Arco de livros",
  "Estante Montessori",
  "Estante de canto",
  "Estante arco-íris",
  "Estante da floresta",
];
sections.Leitura = library;
families.splice(3, 0, "Leitura");
lists[0].push(...library.slice(-4));
const flora = [
  ...botany,
  ...sections.Folhagens,
  ...sections.Floricultura,
  "Planta",
  "Flores",
  "Bonsai",
  "Cacto",
  "Girassol",
  "Mangueira",
  "Coqueiro",
  "Cerejeira",
  "Árvore de maçãs",
  "Arbusto",
  "Pinheiro do jardim",
];
function gardenPot(n, c) {
  const i = botany.indexOf(n),
    leafColor = [
      "#47ab78",
      "#629659",
      "#438c76",
      "#258158",
      "#5aab52",
      "#648353",
      "#9254ae",
      "#4c965b",
      "#47864d",
      "#539644",
      "#1d8860",
      "#57974a",
      "#6da843",
      "#548459",
      "#38a05d",
      "#29836d",
    ][i];
  const xCount = [4, 3, 3, 5, 4, 3, 5, 3, 5, 6, 5, 3, 5, 9, 6, 4][i];
  const leaf = (x, y, k, angle) =>
    shift(
      x,
      y,
      k,
      '<g stroke-width="1">' +
        (i % 4 === 0
          ? e(0, -11, 9, 13, leafColor)
          : p("M0 0Q-19 -11 0 -29Q16 -9 0 0", leafColor)) +
        line("M0 -2V-20", "#e9f5ad99", 1) +
        (i % 4 === 1
          ? line("M-6 -12L0 -9L6 -12M-5 -17L0 -14L5 -17", "#fff7", 1)
          : "") +
        "</g>",
      angle,
    );
  const stems = repeatArt(xCount, (j) => {
    let x = 25 + (70 * j) / (xCount - 1),
      y = 28 + 13 * Math.sin(j * 4 + i);
    return (
      line("M60 75Q" + x + " 60 " + x + " " + y, leafColor, 2.6) +
      leaf(x, y + 5, 0.69, j % 2 ? 24 : -29) +
      leaf((x + 2 * 60) / 3, y + 27, 0.84, j % 2 ? 66 : -67) +
      leaf(x, y + 19, 0.63, j % 2 ? -50 : 50)
    );
  });
  const buds = repeatArt(4, (j) => {
    const x = 26 + j * 21,
      y = 32 + 10 * Math.cos(i + j * 3);
    return i === 8 || i === 9
      ? e(x, y, 7, 8, i === 8 ? gold : "#ff8734")
      : i === 10 || i === 11
        ? shift(
            x,
            y,
            0.56,
            p(
              i === 10 ? "M0 0Q26 0 6 28Q12 13 0 0" : "M-11 0Q0 -7 12 0L0 21Z",
              "#f45250",
            ),
          )
        : [4, 5, 15].includes(i)
          ? flower(x, y, 0.8).replaceAll(
              "white",
              i === 4 ? "#ef464e" : i === 5 ? "#ffb4ca" : "#e6599f",
            )
          : "";
  });
  return svg(
    '<g class="leaves">' +
      stems +
      buds +
      "</g>" +
      [
        r(34, 68, 52, 28, c, 12),
        p("M31 65H89L77 96H43Z", c),
        e(60, 79, 29, 18, c),
        r(36, 64, 48, 32, c),
      ][i % 4] +
      r(32, 64, 56, 7, w, 3) +
      flower(60, 82, 0.7),
  );
}
function bookcase(n, c) {
  const i = [
    "Estante",
    "Biblioteca",
    "Estante escolar",
    ...library.slice(-4),
  ].indexOf(n);
  const woodTone = i === 6 ? "#8b6843" : "#bc8257",
    paper = [
      "#da5861",
      "#7bbfe0",
      "#ffcb5f",
      "#47ac99",
      "#ad8adb",
      "#f5ad9c",
      "#bbd865",
    ];
  const bookRow = (x, y, num) =>
    repeatArt(num, (j) => {
      const h = 13 + ((j * 7 + i) % 8);
      return shift(
        x + j * 7,
        y,
        1,
        r(0, -h, 6.8, h, paper[(j + i + y) % 7], 1) +
          line("M1 -4h5M1 -" + (h - 3) + "h5", "#fffd", 1),
        j === num - 1 ? 13 : 0,
      );
    });
  const frame =
    i === 3
      ? panelShort()
      : r(15, 9, 90, 86, c, 4) + r(21, 15, 78, 73, woodTone, 1);
  function panelShort() {
    return r(10, 38, 100, 57, c) + r(16, 45, 88, 43, woodTone);
  }
  const crown =
    i === 5
      ? shift(60, 12, 0.96, symbolArt(5))
      : i === 6
        ? repeatArt(4, (j) => e(30 + j * 21, 13, 13, 9, "#65ac67"))
        : r(10, i === 3 ? 35 : 5, 100, 7, c);
  let s =
    frame +
    crown +
    repeatArt(3, (j) => {
      if (!j && i === 3) return "";
      const y = 37 + 25 * j;
      return (
        r(18, y, 84, 5, "#e9b479", 1) +
        bookRow(24, y, [6, 9, 5][j]) +
        (j === 0
          ? shift(82, 27, 0.49, symbolArt(i === 2 ? 0 : 3))
          : j === 2
            ? repeatArt(3, (a) =>
                r(70 - a, y - 5 - a * 5, 23, 5, paper[a + (i % 3)], 1),
              )
            : "")
      );
    });
  if (i === 4) s += r(56, 13, 5, 80, c, 1);
  if (i === 3) s += bookRow(26, 35, 8);
  if (i === 1)
    s +=
      r(14, 73, 92, 22, c) +
      pair(
        (j) =>
          r(18 + j * 43, 76, 41, 16, w) + e(38 + j * 43, 84, 2.4, 2.4, gold),
      );
  return svg('<g stroke-width=".95">' + s + "</g>");
}
const screenBounds = {
  TV: [11, 20, 98, 51],
  Panorâmica: [7, 23, 106, 43],
  Retrô: [17, 33, 64, 43],
  Parede: [9, 21, 102, 55],
  Cinema: [19, 14, 82, 46],
};
function television(o, body) {
  const [x, y, a, b] = screenBounds[o.n];
  let channel = "";
  if (o.on) {
    const fish = (x, y, color) =>
      shift(
        x,
        y,
        1,
        p("M-7 0L-15 -7V7Z", color) +
          e(0, 0, 10, 6, color) +
          e(5, -1, 1, 1, dark),
      );
    const sky = r(0, 0, 100, 50, "#87ddf5", 0);
    channel = [
      r(0, 0, 100, 50, "#4698d6", 0) +
        repeatArt(9, (j) => e(j * 13, 50, 10, 5, "#57ce9f")) +
        '<g class="fish">' +
        fish(18, 17, gold) +
        '</g><g class="fish reverse">' +
        fish(82, 33, "#ff94a8") +
        "</g>" +
        repeatArt(5, (j) => e(54 + j * 6, 8 + j * 5, 2, 2, "#fff8")),
      sky +
        e(78, 11, 8, 8, gold) +
        p("M0 34Q35 18 60 34T100 27V50H0Z", "#76c757") +
        '<g class="fish">' +
        shift(20, 32, 0.24, skyArt(5).replace(/^<svg[^>]*>|<\/svg>$/g, "")) +
        "</g>",
      r(0, 0, 100, 50, "#36336b", 0) +
        e(80, 13, 10, 10, "#ffe586") +
        repeatArt(12, (j) => sparkle((j * 19) % 100, (j * 23) % 50, 2)) +
        '<g class="fish">' +
        shift(4, 15, 0.27, skyArt(3).replace(/^<svg[^>]*>|<\/svg>$/g, "")) +
        "</g>",
      sky +
        r(0, 30, 100, 20, "#7db674") +
        '<g class="tvPet">' +
        shift(
          28,
          5,
          0.4,
          wildlife("Tucano", gold).replace(/^<svg[^>]*>|<\/svg>$/g, ""),
        ) +
        "</g>",
    ][o.channel || 0];
  }
  return (
    body.slice(0, -6) +
    `<svg x="${x}" y="${y}" width="${a}" height="${b}" viewBox="0 0 100 50" preserveAspectRatio="none" overflow="hidden" stroke-width=".65">${channel || r(0, 0, 100, 50, "#302f48", 0) + line("M10 29L25 10M17 32L35 11", "#ffffff25", 3)}</svg></svg>`
  );
}
function renderPiece(o) {
  const body = furniture(
    o.n,
    treats.includes(o.n) ? fruitPaint[treats.indexOf(o.n)] : colors[o.c],
    o.d,
  );
  if (screenBounds[o.n]) return television(o, body);
  if (o.n === "Fonte")
    return (
      body.slice(0, -6) +
      '<g class="waterJets">' +
      repeatArt(5, (j) => e(32 + j * 14, 24 + (j % 2) * 8, 2, 4, "#9beaff")) +
      "</g></svg>"
    );
  return body;
}
function channelUp() {
  const o = room().stuff[sel];
  o.on = true;
  o.channel = ((o.channel || 0) + 1) % 4;
  sfx(0);
  draw();
}
function shelfAction() {
  modal(
    "<h2>Hora da leitura</h2><p>Escolha o que abrir na estante.</p>" +
      btn("Diário de viagem", "journal()", true) +
      btn("Trilhas", "levels()") +
      btn("Minha pausa", "habits()") +
      btn("Voltar", "book.close()"),
  );
}
function livingClass(o) {
  let result = lightsOn(o)
    ? streetLight.includes(o.n)
      ? "powered lit"
      : "running"
    : "";
  if (
    flora.includes(o.n) &&
    (exterior.effect === 2 ||
      room().stuff.some((a) => a.n === "Ventilador" && a.on))
  )
    result += " swaying";
  if (o.n === "Balanço de jardim") result += " rocking";
  if (pets.includes(o.n)) result += " breathing";
  return result;
}
