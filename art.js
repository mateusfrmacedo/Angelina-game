const colors = [
  "#a37aec",
  "#ff92b3",
  "#64cfbe",
  "#ffc658",
  "#80baff",
  "#ff8865",
  "#fff3dc",
  "#694976",
];
const r = (x, y, w, h, c, k = 6) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${k}" fill="${c}"/>`,
  e = (x, y, a, b, c) =>
    `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}"/>`,
  p = (d, c = "none") => `<path d="${d}" fill="${c}"/>`,
  svg = (s, v = "0 0 120 100") =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" stroke="#65375a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`,
  pair = (f) => f(0) + f(1),
  w = "#fff8df",
  wood = "#d78a58",
  dark = "#513150",
  gold = "#ffd04f",
  flower = (x, y, a) =>
    `<g transform="translate(${x} ${y}) scale(${a})" stroke="none">${[0, 60, 120, 180, 240, 300].map((t) => `<ellipse rx="3" ry="6" cy="-5" transform="rotate(${t})" fill="white"/>`).join("")}${e(0, 0, 3, 3, gold)}</g>`;
function girl([t, b, g, s]) {
  let shirt = ["#315594", colors[1], colors[2], colors[0]][t],
    shoe = [colors[0], colors[1], gold, colors[4]][s];
  return svg(
    `<defs><pattern id="stripe" width="10" height="10" patternUnits="userSpaceOnUse" stroke="none">${r(0, 0, 10, 10, "white", 0) + r(0, 0, 10, 4, "#ffbcd2", 0) + r(0, 5, 10, 3, "#91dedb", 0)}</pattern></defs>` +
      pair((i) => r(32 + i * 21, 133, 15, 83, "#ffc39b", 7)) +
      r(42, 71, 16, 25, "#ffc39b") +
      p(
        "M33 89 Q23 88 20 106 L10 144 Q9 157 19 151 L34 108 M67 89 Q77 88 80 106 L90 144 Q91 157 81 151 L66 108",
        "#ffc39b",
      ) +
      p(
        b === 1
          ? "M29 134H71L70 209H52L50 155L48 209H30Z"
          : b === 2
            ? "M29 135H71L82 173Q50 181 18 173Z"
            : "M29 134H71L72 175H52L50 155L48 175H28Z",
        ["url(#stripe)", "#5489ca", "#e692d3", "#7553b1", "#549acf"][b],
      ) +
      p(
        "M40 87Q50 99 60 87L73 90L81 107L70 112L68 108L73 139Q50 147 27 139L32 108L30 112L19 107L27 90Z",
        shirt,
      ) +
      (t
        ? flower(50, 114, 1.2)
        : [0, 1, 2, 3, 4, 5, 6, 7, 8]
            .map((i) =>
              flower(36 + (i % 3) * 14, 101 + Math.floor(i / 3) * 15, 0.56),
            )
            .join("")) +
      pair(
        (i) =>
          r(29 + 23 * i, s === 2 ? 191 : 208, 19, s === 2 ? 30 : 13, shoe) +
          r(22 + 30 * i, 214, 26, 12, shoe) +
          r(22 + 30 * i, 223, 26, 5, w, 2) +
          flower(36 + i * 27, 215, 0.43),
      ) +
      '<image href="face.png" width="100" height="93"/>' +
      (g
        ? `<g transform="rotate(-4 50 51)" stroke="${g === 1 ? dark : "#cd3781"}" stroke-width="2.6">${pair((i) => e(40 + 20 * i, 51, 9, 8, "#b8faff33")) + p("M49 51h2")}</g>`
        : ""),
    "0 0 100 230",
  );
}
function art(n, c = colors[0], decal = 0) {
  let legs = pair((i) => r(16 + 79 * i, 71, 9, 26, wood)),
    eyes =
      pair(
        (i) =>
          e(48 + i * 24, 43, 6, 8, dark) + e(46 + i * 24, 40, 2, 2, "white"),
      ) + p("M56 53q4 5 8 0"),
    pot = r(41, 67, 38, 30, c) + r(36, 62, 48, 10, c),
    leaves = p(
      "M60 62Q13 61 13 25Q50 23 60 62Q36 25 60 4Q84 25 60 62Q70 20 107 25Q107 61 60 62",
      "#54bc83",
    ),
    books =
      pair(
        (i) =>
          r(30 + i * 12, 30, 12, 36, i ? gold : c, 2) +
          r(32 + i * 12, 35, 8, 4, w, 1),
      ) + p("M55 32L67 29L77 63L65 66Z", "#73cbbb"),
    doll =
      pair(
        (i) =>
          r(49 + i * 14, 75, 9, 21, "#ffbf91") +
          e(53 + i * 14, 93, 8, 4, c) +
          e(32 + i * 56, 21, 17, 17, c),
      ) +
      p("M48 59H72L82 84H38Z", c) +
      e(60, 36, 33, 29, "#ffcdac") +
      p("M27 39Q23 4 60 5Q95 4 93 38Q74 33 65 19Q51 34 27 39", c) +
      eyes +
      flower(83, 19, 0.8),
    seat =
      legs +
      r(12, 24, 96, 58, c, 18) +
      r(15, 60, 90, 27, c, 10) +
      pair((i) => r(4 + i * 92, 49, 20, 39, c, 12)) +
      flower(60, 44, 1),
    cab = legs + r(19, 6, 82, 83, c),
    wheel = (x) => e(x, 81, 15, 15, dark) + e(x, 81, 8, 8, w);
  let items = {
    Cama:
      legs +
      r(6, 28, 18, 59, wood) +
      r(13, 49, 41, 17, w) +
      r(8, 63, 104, 24, wood) +
      r(39, 51, 74, 32, c) +
      flower(75, 67, 1),
    Sofá: seat,
    Poltrona: '<g transform="translate(18 0) scale(.7 1)">' + seat + "</g>",
    Mesa: legs + r(6, 57, 108, 18, c),
    Banco: legs + r(11, 62, 98, 16, c, 12),
    Armário:
      cab +
      p("M60 6V89") +
      pair((i) => e(52 + i * 16, 51, 4, 4, gold) + flower(40 + i * 40, 25, 1)),
    Cômoda:
      cab +
      [12, 37, 62]
        .map((y) => r(24, y, 72, 22, w) + e(60, y + 11, 5, 4, c))
        .join(""),
    Estante: cab + r(25, 12, 70, 70, w) + books + r(24, 66, 72, 6, wood),
    Geladeira:
      r(29, 3, 62, 94, c, 10) +
      p("M29 40H91M38 23V33M38 49V60") +
      flower(69, 23, 0.85),
    Fogão:
      cab +
      r(28, 36, 64, 43, dark) +
      r(34, 42, 52, 30, "#b1dbef") +
      [36, 60, 84].map((x) => e(x, 21, 6, 6, w)).join(""),
    TV:
      r(51, 65, 18, 25, dark) +
      r(33, 87, 54, 8, dark) +
      r(4, 13, 112, 65, c) +
      r(11, 20, 98, 51, "#554476") +
      flower(60, 46, 1.7),
    Planta: leaves + pot,
    Flores:
      leaves +
      pot +
      flower(26, 30, 1.3) +
      flower(61, 17, 1.45) +
      flower(92, 32, 1.3),
    Luz:
      r(56, 37, 8, 54, wood) +
      r(35, 88, 50, 9, c) +
      p("M39 9H81L99 57H21Z", c) +
      flower(60, 35, 1),
    Tapete: e(60, 80, 58, 18, c) + e(60, 80, 48, 13, w) + e(60, 80, 41, 10, c),
    Quadro: r(15, 6, 90, 88, wood) + r(22, 13, 76, 74, c) + flower(60, 50, 2.8),
    Espelho:
      e(60, 50, 36, 47, c) +
      e(60, 50, 29, 40, "#caefff") +
      p("M44 41L64 21M46 54L69 31"),
    Livros: books + r(20, 66, 80, 13, c) + r(15, 79, 85, 15, gold),
    Bia: doll,
    Lua: doll + flower(38, 17, 1.5),
    Mel: doll + p("M45 18L39 3L54 10L60 1L69 10L82 3L76 18Z", gold),
    Gato:
      p("M26 44L25 7L48 23H72L95 7L94 44Q98 76 60 76Q22 76 26 44", c) +
      eyes +
      pair((i) => e(42 + i * 36, 77, 15, 10, c)),
    Urso:
      pair(
        (i) => e(34 + i * 52, 20, 15, 15, c) + e(40 + i * 40, 83, 16, 14, c),
      ) +
      e(60, 68, 23, 24, c) +
      e(60, 38, 34, 29, c) +
      eyes +
      flower(60, 76, 0.8),
    Carro:
      p("M6 79V54Q6 45 22 44L39 17Q43 12 77 14L98 43Q116 45 116 62V79Z", c) +
      p("M31 43L45 21H75L89 43Z", "#c1eeff") +
      p("M60 22V43") +
      wheel(30) +
      wheel(92) +
      e(107, 55, 6, 5, gold) +
      [
        flower(60, 62, 1.2),
        p("M60 74Q35 55 52 52Q58 52 60 57Q73 45 73 59Z", "#ff5698"),
        r(42, 54, 37, 10, w),
      ][decal],
  };
  return svg(items[n]);
}
function avatar() {
  let {
    look: [t, b, g, s],
    ink,
    print,
  } = state;
  let body = girl(state.look),
    top = ink[0] || ["#315594", "#f886bc", "#64cfbe", "#ab86ff", "#f88c63"][t],
    bottom =
      ink[1] || ["url(#stripe)", "#5489ca", "#e692d3", "#7553b1", "#549acf"][b];
  let shapes = [
    "M29 86L36 86Q46 103 69 103L70 139H29Z",
    "M40 87Q50 99 60 87L73 90L81 107L70 112L68 108L73 139Q50 147 27 139L32 108L30 112L19 107L27 90Z",
    "M35 86L42 86Q50 107 58 86H65L72 140H28Z",
    "M39 86Q50 97 61 86Q85 85 79 111L69 110L68 132L84 178Q50 186 16 178L32 132L31 110L21 111Q15 85 39 86",
    "M38 86L62 86L74 91L88 137L77 141L69 115L72 141H28L31 115L23 141L12 137L26 91Z",
  ];
  let pattern =
    print === 0
      ? [0, 1, 2, 3, 4, 5, 6, 7, 8]
          .map((i) =>
            flower(37 + (i % 3) * 13, 105 + Math.floor(i / 3) * 14, 0.5),
          )
          .join("")
      : print === 1
        ? p(
            "M50 125Q29 106 44 106L50 110Q59 100 62 111Q62 116 50 125",
            "#ff658c",
          )
        : print === 2
          ? '<g stroke="white" stroke-width="4">' +
            p("M33 108H67M33 118H67M33 128H67") +
            "</g>"
          : "";
  let clothes =
    p(shapes[t], top) +
    pattern +
    (t === 0
      ? p("M65 103L69 90L70 103M27 84Q45 103 73 99L75 111Q41 116 21 96Z", top) +
        flower(33, 97, 0.55) +
        flower(53, 105, 0.55)
      : "") +
    (t === 3 ? r(31, 130, 38, 6, gold) : "");
  if (b === 4 && t !== 3)
    clothes +=
      p("M30 142L32 90H38L40 110H60L62 90H68L70 142Z", bottom) +
      r(41, 118, 18, 14, bottom) +
      flower(50, 125, 0.5);
  return (
    body
      .slice(0, body.indexOf('<path d="M40 87'))
      .replace(
        'fill="' +
          ["url(#stripe)", "#5489ca", "#e692d3", "#7553b1", "#549acf"][b] +
          '"',
        'fill="' + bottom + '"',
      ) +
    clothes +
    body.slice(
      body.indexOf('<rect x="29" y="', body.indexOf('<path d="M40 87')),
    )
  );
}
const pets = [
  "Beagle",
  "Poodle",
  "Husky",
  "Dachshund",
  "Gatinho",
  "Papagaio",
  "Coelho",
];
function pet(n, c) {
  let i = pets.indexOf(n),
    fur = [wood, w, "#8594b6", "#a76039", c, "#59ce86", w][i];
  let ears = pair((j) =>
    i === 6
      ? e(44 + j * 32, 23, 10, 22, fur)
      : i === 2 || i === 4
        ? p("M" + (29 + j * 40) + " 40l2 -30l23 22Z", fur)
        : i === 5
          ? e(35 + j * 50, 72, 11, 20, "#47a4db")
          : e(29 + j * 62, 49, 12, 22, i === 1 ? w : "#824435"),
  );
  return svg(
    e(60, 75, i === 3 ? 45 : 27, 21, fur) +
      ears +
      pair((j) => e(43 + j * 34, 90, 13, 8, fur)) +
      r(38, 68, 44, 10, c) +
      e(60, 77, 5, 5, gold) +
      e(60, 47, 32, 26, fur) +
      (i === 1
        ? [40, 53, 67, 80].map((x) => e(x, 25, 11, 10, w)).join("")
        : "") +
      pair(
        (j) => e(46 + j * 28, 46, 5, 6, dark) + e(45 + j * 28, 44, 2, 2, w),
      ) +
      (i === 5
        ? p("M49 58Q60 39 71 58L60 71Z", gold)
        : e(60, 59, 13, 9, w) +
          e(60, 56, 5, 3, dark) +
          p("M55 61Q60 66 65 61")),
  );
}
