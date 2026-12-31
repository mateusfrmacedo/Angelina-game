// Chaves antigas continuam válidas nas casas já salvas.
const sections = {
  Eletros: [
    "Lavadora",
    "Ventilador",
    "Liquidificador",
    "Microondas",
    "Torradeira",
    "Cafeteira",
  ],
  Cadeiras: [
    "Cadeira coração",
    "Cadeira escolar",
    "Cadeira de praia",
    "Cadeira",
    "Gamer",
  ],
  Camas: ["Cama", "Beliche", "Dossel", "Cabana", "Berço", "Rede"],
  Sofás: ["Sofá", "Recamier", "Canto", "Nuvem", "Divã"],
  Assentos: ["Poltrona", "Banco", "Pufe", "Balanço"],
  Mesas: [
    "Mesa",
    "Redonda",
    "Centro",
    "Escrivaninha",
    "Penteadeira",
    "Cabeceira",
  ],
  Armários: ["Armário", "Cômoda", "Estante", "Casinha", "Cristaleira", "Baú"],
  TVs: ["TV", "Panorâmica", "Retrô", "Parede", "Cinema"],
  Cozinha: ["Geladeira", "Duplex", "Fogão", "Frigobar", "Pia", "Ilha", "Forno"],
  Luminárias: ["Abajur", "Luz", "Leitura", "Luar", "Lustre"],
};
const labels = {
  Cama: "Cama floral",
  Dossel: "Cama de princesa",
  Cabana: "Cama cabana",
  Rede: "Rede de descanso",
  Recamier: "Sofá de botões",
  Sofá: "Sofá floral",
  Canto: "Sofá de canto",
  Nuvem: "Sofá nuvem",
  Divã: "Divã clássico",
  Balanço: "Poltrona suspensa",
  Cadeira: "Cadeira de madeira",
  Gamer: "Cadeira gamer",
  Mesa: "Mesa retangular",
  Redonda: "Mesa redonda",
  Centro: "Mesa de centro",
  Cabeceira: "Mesa de cabeceira",
  Casinha: "Estante casinha",
  Baú: "Baú de brinquedos",
  TV: "TV clássica",
  Panorâmica: "TV de tela larga",
  Retrô: "TV retrô",
  Parede: "TV de parede",
  Cinema: "TV com rack",
  Duplex: "Geladeira dupla",
  Geladeira: "Geladeira retrô",
  Pia: "Pia com armário",
  Ilha: "Ilha de cozinha",
  Forno: "Forno de bancada",
  Luz: "Luminária de chão",
  Leitura: "Luz de leitura",
  Luar: "Abajur de lua",
  Abajur: "Abajur floral",
};
const families = Object.keys(sections);
lists[0] = Object.values(sections).flat();
const normal = {
  Lavadora: 37,
  Ventilador: 28,
  Liquidificador: 22,
  Microondas: 23,
  Torradeira: 17,
  Cafeteira: 23,
  Cama: 43,
  Beliche: 52,
  Cabana: 46,
  Dossel: 50,
  Rede: 43,
  Armário: 53,
  Estante: 46,
  Casinha: 48,
  Cristaleira: 49,
  Geladeira: 49,
  Duplex: 51,
  Pufe: 22,
  Centro: 30,
  Abajur: 19,
  Luar: 21,
  Lustre: 26,
  Leitura: 23,
  Luz: 42,
  Cabeceira: 23,
  Forno: 21,
  Frigobar: 28,
  TV: 27,
  Panorâmica: 32,
  Parede: 30,
  Cinema: 41,
  Balanço: 44,
  Penteadeira: 42,
};
const baseSize = (n) => normal[n] || 35;
const finishes = [0, 1, 2, 4, 3, 5, 6, 7];
function sectionMenu() {
  return (
    btn("☰ Catálogo", "allFurniture()") +
    families
      .map((f, i) =>
        btn(
          furniture(sections[f][0], colors[finishes[i % 8]]) +
            (f === "SalaDeAula" ? "Sala de aula" : f),
          "catalog(" + i + ")",
        ),
      )
      .join("")
  );
}
function allFurniture() {
  modal(
    '<div class="shop"><h2>Móveis e decoração</h2><div class="samples">' +
      families
        .map((name, i) =>
          btn(
            '<span style="height:60px">' +
              furniture(sections[name][0], colors[i % 8]) +
              "</span>" +
              (name === "SalaDeAula" ? "Sala de aula" : name),
            "catalog(" + i + ")",
          ),
        )
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      "</div>",
  );
}
let groupIndex = 0,
  scaleIndex = 1,
  swapping = false;
function catalog(i, swap = false) {
  groupIndex = i;
  swapping = swap;
  scaleIndex = 1;
  showModels();
}
function showModels() {
  let f = families[groupIndex];
  modal(
    '<div class="shop"><h2>' +
      (swapping ? "Trocar modelo" : f === "SalaDeAula" ? "Sala de aula" : f) +
      '</h2><div class="sizes">' +
      (swapping
        ? "A posição, a cor e o tamanho serão mantidos."
        : ["Pequeno", "Médio", "Grande"]
            .map((n, i) =>
              btn(n, "scaleIndex=" + i + ";showModels()", scaleIndex === i),
            )
            .join("")) +
      '</div><div class="samples">' +
      sections[f]
        .map((n, j) =>
          btn(
            '<span style="height:' +
              (swapping ? 100 : [72, 92, 112][scaleIndex]) +
              'px">' +
              furniture(
                n,
                colors[
                  swapping
                    ? room().stuff[sel].c
                    : finishes[(groupIndex + j) % 8]
                ],
              ) +
              "</span>" +
              (labels[n] || n) +
              (allowed(n) ? "" : " · " + rooms[onlyHere[n][0]]),
            "chooseModel(" + j + ")",
            swapping && room().stuff[sel].n === n,
          ),
        )
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      "</div>",
  );
}
function chooseModel(j) {
  let n = sections[families[groupIndex]][j],
    a = room().stuff;
  if (!checkLocation(n)) return;
  book.close();
  if (swapping) {
    a[sel].n = n;
    delete a[sel].manualLight;
    a[sel].on = false;
    draw();
    pop();
    return;
  }
  const distance = (x) =>
    Math.min(
      ...a.filter((o) => o.n !== "Tapete").map((o) => Math.abs(o.x - x)),
    );
  a.push(
    item(
      n,
      n.startsWith("Piscina")
        ? 76
        : [72, 38, 18, 82, 52].sort((x, y) => distance(y) - distance(x))[0],
      n === "Lustre"
        ? 42
        : n === "Parede" || [4, 6, 11].includes(seriesMap[n]?.[0])
          ? 47
          : 86,
      Math.round(baseSize(n) * [0.72, 1, 1.32][scaleIndex]),
      finishes[(groupIndex + j) % 8],
    ),
  );
  sel = a.length - 1;
  applyEdit();
}
function swapModel() {
  catalog(
    families.findIndex((f) => sections[f].includes(room().stuff[sel].n)),
    true,
  );
}
function sizeMenu() {
  let o = room().stuff[sel];
  modal(
    "<h2>" +
      (labels[o.n] || o.n) +
      "</h2>" +
      ["Pequeno", "Médio", "Grande"]
        .map((x, i) =>
          btn(
            x,
            "book.close();resizePiece(" + i + ")",
            o.h === Math.round(baseSize(o.n) * [0.72, 1, 1.32][i]),
          ),
        )
        .join("") +
      btn("Voltar", "book.close()"),
  );
}
function resizePiece(i) {
  let o = room().stuff[sel],
    h = Math.round(baseSize(o.n) * [0.72, 1, 1.32][i]);
  if (h !== o.h) edit(h - o.h);
}
function design(n, c) {
  if (!lists[0].includes(n)) return null;
  const cream = "#fff2d6",
    oak = "#be7746",
    honey = "#f8bd7d",
    blue = "#bce8ec",
    ink = "#48354e";
  const two = (x, y, f) => f(x) + f(y),
    rail = (x, y, h) => r(x, y, 6, h, oak, 2),
    feet = two(15, 97, (x) => rail(x, 75, 22));
  const rim = (x, y, a, b, k = 5) =>
    r(x, y, a, b, c, k) +
    line("M" + (x + 4) + " " + (y + 4) + "h" + (a - 8), "#ffffff88", 2);
  const shelf = (y) => r(7, y, 106, 7, honey, 2);
  const pillow = (x, y) =>
    r(x, y, 25, 18, cream, 7) + flower(x + 12, y + 9, 0.55);
  const bunk = (y) =>
    r(12, y, 96, 15, c) + r(14, y - 7, 31, 10, cream) + shelf(y + 12);
  const drawer = (x, y, a) =>
    r(x, y, a, 18, c, 3) + e(x + a / 2, y + 9, 3, 3, gold);
  const pull = (x, y) => r(x, y, 19, 4, gold, 2);
  const screen = (x, y, a, b) =>
    r(x, y, a, b, ink, 4) +
    r(x + 3, y + 3, a - 6, b - 6, "#536294", 2) +
    line(
      "M" + (x + 9) + " " + (y + 21) + "l13 -13m-4 17l15 -15",
      "#b0dfee99",
      3,
    );
  const shade = (x, y) =>
    e(x, y, 10, 10, "#ffde7a") +
    p("M" + (x - 16) + " " + y + "l7 -22h18l7 22Z", c);
  const panel = two(
    24,
    62,
    (x) =>
      r(x, 20, 34, 55, blue, 3) +
      line(
        "M" + (x + 4) + " 39l13 -13M" + (x + 13) + " 41l10 -10",
        "white",
        2,
      ) +
      r(x, 48, 34, 4, honey, 0),
  );
  const models = {
    Beliche: () =>
      two(7, 106, (x) => rail(x, 7, 90)) +
      bunk(19) +
      bunk(70) +
      two(73, 94, (x) => rail(x, 26, 70)) +
      [39, 53, 67, 81].map((y) => r(74, y, 25, 4, honey, 1)).join(""),
    Dossel: () =>
      two(9, 105, (x) => rail(x, 17, 80)) +
      bunk(69) +
      p(
        "M6 19Q60 -13 114 19L108 65L91 65Q98 34 83 23Q60 38 37 23Q22 34 29 65H12Z",
        c,
      ) +
      flower(60, 16, 0.88) +
      two(8, 94, (x) => r(x, 48, 18, 5, gold)),
    Cabana: () =>
      two(10, 104, (x) => rail(x, 40, 57)) +
      bunk(68) +
      p("M3 45L60 3L117 45L110 51L60 14L10 51Z", honey) +
      p("M17 41Q60 60 103 41") +
      [25, 43, 60, 77, 95]
        .map((x, i) =>
          e(x, i === 0 || i === 4 ? 47 : 52, 4, 4, i % 2 ? c : gold),
        )
        .join(""),
    Rede: () =>
      p("M4 28Q59 92 116 28Q67 146 4 28Z", c) +
      line("M11 40Q61 105 109 40", cream, 4) +
      two(6, 108, (x) => rail(x, 21, 76)) +
      p("M11 28L33 55M109 28L86 55") +
      pillow(23, 40),
    Canto: () =>
      feet +
      rim(5, 26, 110, 53, 12) +
      [12, 45, 78].map((x) => r(x, 32, 30, 25, cream, 8)).join("") +
      rim(5, 55, 107, 25) +
      rim(72, 54, 43, 40, 8) +
      r(8, 48, 13, 32, c),
    Nuvem: () =>
      feet +
      p("M9 69C-9 43 13 29 27 37C29 11 70 4 79 30C107 16 125 53 108 71Z", c) +
      rim(9, 62, 102, 25, 12) +
      two(21, 73, (x) => pillow(x, 47)),
    Divã: () =>
      feet +
      p("M9 78V29Q16 11 33 27Q51 65 100 56Q116 43 113 70L107 84H15Z", c) +
      r(13, 66, 94, 13, cream) +
      e(21, 38, 7, 7, gold) +
      pillow(32, 48),
    Balanço: () =>
      p("M60 5V20M41 96H92M73 96Q118 3 60 5") +
      e(60, 53, 34, 36, honey) +
      e(60, 54, 27, 29, cream) +
      rim(33, 62, 54, 19, 9) +
      pillow(47, 44),
    Cadeira: () =>
      two(32, 82, (x) => rail(x, 13, 84)) +
      rim(29, 13, 62, 31, 10) +
      r(26, 57, 68, 13, c) +
      flower(60, 29, 0.95),
    Gamer: () =>
      p("M33 94L60 83L87 94M60 64V88") +
      two(33, 87, (x) => e(x, 93, 4, 4, dark)) +
      p("M39 64L30 30L43 7H77L90 30L81 64Z", ink) +
      rim(41, 13, 38, 48, 10) +
      two(21, 83, (x) => r(x, 48, 16, 7, ink)) +
      rim(28, 60, 64, 13),
    Redonda: () =>
      r(53, 43, 14, 48, honey) +
      e(60, 90, 30, 7, oak) +
      e(60, 43, 54, 18, c) +
      e(60, 37, 54, 17, cream) +
      flower(60, 37, 1),
    Centro: () =>
      feet +
      r(11, 76, 98, 9, oak) +
      rim(5, 56, 110, 17, 8) +
      line("M24 63H91", cream, 2),
    Penteadeira: () =>
      feet +
      e(60, 31, 32, 28, c) +
      e(60, 31, 25, 23, blue) +
      line("M47 31L63 15M51 38L66 23", "white", 3) +
      shelf(57) +
      two(10, 61, (x) => drawer(x, 64, 49)),
    Cabeceira: () =>
      feet +
      rim(13, 34, 94, 54) +
      shelf(30) +
      r(20, 42, 80, 20, cream) +
      pull(51, 50) +
      drawer(20, 65, 80),
    Casinha: () =>
      r(18, 31, 84, 65, cream) +
      p("M8 34L60 3L112 34L105 40L60 15L15 41Z", c) +
      r(18, 60, 84, 6, oak) +
      [26, 36, 46, 68, 78]
        .map((x, i) => r(x, 39, 9, 21, colors[i], 1))
        .join("") +
      pillow(61, 73),
    Cristaleira: () =>
      feet +
      rim(17, 9, 86, 79) +
      panel +
      shelf(6) +
      two(54, 66, (x) => e(x, 56, 3, 3, gold)),
    Baú: () =>
      r(11, 38, 98, 56, c, 15) +
      r(10, 58, 100, 37, honey) +
      two(22, 89, (x) => r(x, 39, 9, 56, c)) +
      r(51, 53, 18, 17, gold) +
      e(60, 60, 3, 3, dark),
    Retrô: () =>
      feet +
      p("M39 4L60 25L81 4") +
      rim(8, 23, 104, 64, 11) +
      screen(14, 30, 70, 49) +
      two(42, 65, (y) => e(98, y, 7, 7, cream)),
    Parede: () =>
      rim(2, 14, 116, 69, 4) + screen(6, 18, 108, 61) + e(60, 81, 1, 1, gold),
    Cinema: () =>
      feet +
      screen(16, 11, 88, 52) +
      r(47, 63, 26, 6, ink) +
      shelf(69) +
      two(10, 61, (x) => drawer(x, 76, 49)),
    Frigobar: () =>
      rim(24, 24, 72, 72, 12) + pull(34, 36) + flower(71, 66, 1.25),
    Pia: () =>
      p("M48 37V18Q48 6 67 12V22") +
      rim(12, 44, 96, 51) +
      shelf(38) +
      e(60, 41, 23, 5, blue) +
      p("M60 46V95") +
      two(51, 69, (x) => e(x, 59, 3, 3, gold)),
    Ilha: () =>
      rim(16, 42, 88, 54) +
      r(4, 34, 112, 13, honey) +
      two(22, 62, (x) => drawer(x, 53, 36)) +
      r(23, 76, 74, 12, cream),
    Forno: () =>
      rim(7, 28, 106, 65, 10) +
      screen(12, 34, 70, 52) +
      two(45, 72, (y) => e(96, y, 7, 7, gold)),
    Leitura: () =>
      p("M40 87L77 53L46 17L35 32") +
      r(23, 86, 55, 10, c) +
      e(77, 53, 6, 6, gold) +
      shade(34, 44),
    Luar: () =>
      r(26, 84, 68, 12, c) +
      p("M65 5C3 17 18 96 73 82Q93 78 99 55Q36 73 65 5Z", gold) +
      flower(76, 33, 1.05),
    Lustre: () =>
      p("M60 3V77M19 59Q60 100 101 59") +
      shade(20, 54) +
      shade(100, 54) +
      shade(60, 65) +
      e(60, 87, 8, 9, gold),
  };
  return models[n] ? svg(models[n]()) : null;
}
