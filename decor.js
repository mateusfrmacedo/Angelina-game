const designs = {
  "Sofás especiais":
    "Pétala|Chesterfield|Bambu|Modular|Concha|Capitonê|Bicolor|Sofá-cama|Arco-íris|Sofá de leitura|Orelhas de gato|Sofá redondo",
  Folhagens:
    "Palmeira|Samambaia|Costela-de-adão|Espada|Suculenta|Jiboia|Bambu-da-sorte|Figueira|Cacto bola|Babosa|Bananeira|Pinheiro",
  Floricultura:
    "Rosas|Tulipas|Lavanda|Margaridas|Orquídea|Lírios|Hortênsia|Girassóis|Hibisco|Lótus|Flor de cerejeira|Copo-de-leite",
  Almofadas: "Almofada",
  Galeria: "Quadro",
  Iluminação: "Luminária",
  Nichos:
    "Nicho redondo|Escada|Colmeia|Árvore de livros|Porta-retratos|Prateleira dupla|Arco de livros|Prateleira suspensa|Cristaleira baixa|Cubo triplo|Organizador|Biblioteca",
  Poltronas:
    "Balanço de madeira|Poltrona ovo|Cadeira de diretor|Banqueta alta|Poltrona de vime|Trono|Poltrona de asas|Cadeira de praia listrada|Pufe pera|Cadeira de rodas|Cadeira giratória|Banco de jardim",
  Mesinhas:
    "Mesa tulipa|Mesa de piquenique|Mesa de vidro|Mesa de desenho|Mesa industrial|Mesa de jantar|Mesa de chá|Bancada com gavetas|Mesa dobrável|Mesa de jogos|Mesa em L|Mesa com nichos",
  Tapetes: "Tapete",
  Dormitório:
    "Cama de carro|Cama de barco|Cama nuvem|Beliche com escada|Cama de solteiro|Cama de casal|Cama de gato|Cama de flores|Cama com gavetas|Cama de castelo|Cama de bambu|Cama de coração",
  Relógios: "Relógio",
};
const motifs = [
  "Sol",
  "Lua",
  "Gato",
  "Coração",
  "Estrela",
  "Arco-íris",
  "Melancia",
  "Urso",
  "Borboleta",
  "Montanha",
  "Margarida",
  "Mar",
];
const seriesMap = {};
Object.entries(designs).forEach(([name, data], k) => {
  const names = data.includes("|")
    ? data.split("|")
    : motifs.map((m) => data + " " + m);
  sections[name] = names;
  names.forEach((n, i) => {
    seriesMap[n] = [k, i];
    normal[n] = [38, 32, 25, 16, 26, 24, 33, 32, 32, 43, 45, 19][k];
    if (k === 10) limit([n], 0);
    if (k === 5) powers.push(n);
  });
});
families.splice(2, 0, ...Object.keys(designs));
lists[0] = Object.values(sections).flat();
const repeatArt = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const shift = (x, y, s, body, a = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${body}</g>`;
function symbolArt(i) {
  const rose = "#f76791",
    mint = "#62bd98",
    peach = "#f0b46d";
  return [
    repeatArt(8, (j) =>
      shift(0, 0, 1, line("M0 -12V-17", "#da8539", 2.4), j * 45),
    ) + e(0, 0, 10, 10, gold),
    p("M2 -15Q-9 7 14 6C-5 30 -28 -8 2 -15", gold),
    p("M-13 1V-14L-5 -9H5L13 -14V3Q12 16 0 15Q-14 15 -13 1", w) +
      e(-5, 2, 1, 2, dark) +
      e(5, 2, 1, 2, dark) +
      e(0, 6, 2, 1, rose),
    p("M0 14C-30 -5 -8 -22 0 -8C11 -22 28 -6 0 14", rose),
    p("M0 -16L5 -5L16 -4L8 4L10 15L0 9L-10 15L-8 4L-16 -4L-5 -5Z", gold),
    repeatArt(4, (j) =>
      line(
        "M" +
          (-16 + j * 4) +
          " 8a" +
          (16 - j * 4) +
          " " +
          (16 - j * 4) +
          " 0 0 1 " +
          (32 - j * 8) +
          " 0",
        [rose, gold, mint, "#967edd"][j],
        4,
      ),
    ),
    p("M-16 -6H16Q0 29 -16 -6", mint) +
      p("M-13 -6H13Q0 22 -13 -6", rose) +
      e(0, 2, 1, 1, dark),
    e(-10, -9, 6, 6, peach) +
      e(10, -9, 6, 6, peach) +
      e(0, 1, 13, 13, peach) +
      e(-5, 0, 1, 1, dark) +
      e(5, 0, 1, 1, dark) +
      e(0, 6, 6, 4, w),
    shift(0, 0, 5, bothWings("#8acdf3")) + e(0, 0, 2, 8, dark),
    p("M-17 10L-5 -12L4 1L10 -6L18 10Z", mint) + p("M-11 -2L-5 -12L1 -2Z", w),
    flower(0, 0, 1.48),
    e(6, -6, 7, 7, gold) + p("M-17 0Q-8 -6 0 0T17 0V10H-17Z", "#69c6df"),
  ][i];
}
function catalogDrawing(n, c) {
  const [k, i] = seriesMap[n],
    oak = "#ba7644",
    sand = "#f6c48e",
    cream = "#fff1d7",
    sea = "#5ac4a5",
    coral = "#f78293",
    blue = "#7fc9f2";
  const icon = (x, y, z) => shift(x, y, z, symbolArt(i));
  const legs = pair((j) => r(14 + 84 * j, 68, 8, 29, oak, 2));
  const panel = (x, y, a, b, f = c, round = 6) =>
    r(x, y, a, b, f, round) +
    line("M" + (x + 5) + " " + (y + 4) + "h" + (a - 10), "#fff7", 1.7);
  const cushion = (x, y, z, f) =>
    shift(
      x,
      y,
      z,
      panel(-12, -11, 24, 22, f, 7) + flower(0, 0, 0.58),
      x < 60 ? -10 : 10,
    );
  const bolsters = pair((j) =>
    cushion(27 + j * 66, 55, 0.95, j ? cream : coral),
  );
  const buttons = repeatArt(5, (j) => e(25 + j * 17, 43, 2.3, 2.3, gold));
  const pillows = repeatArt(2, (j) => r(18 + j * 44, 42, 40, 19, w, 8));
  const base = legs + panel(7, 62, 106, 22);
  const arms = pair((j) => panel(4 + j * 94, 47, 18, 38, c, 8));
  const shelf = (y) => r(12, y, 96, 7, oak, 2);
  const books = (x, y, z = 1) =>
    shift(
      x,
      y,
      z,
      repeatArt(4, (j) =>
        r(
          j * 8,
          -20 + (j % 2) * 4,
          8,
          20 - (j % 2) * 4,
          [gold, sea, coral, c][j],
          1,
        ),
      ),
    );
  const side = pair((j) => r(11 + j * 91, 13, 7, 82, oak));
  let s = "";
  if (k === 0) {
    s = [
      repeatArt(5, (j) =>
        shift(60, 66, 1, e(0, -20, 18, 30, c), -62 + j * 31),
      ) +
        base +
        bolsters,
      panel(8, 20, 104, 62, c, 21) +
        p("M14 28L51 59L84 28L106 51M39 27L77 59L104 31") +
        buttons +
        base +
        arms,
      side +
        repeatArt(7, (j) => r(16 + j * 13, 32, 10, 38, sand)) +
        base +
        bolsters,
      legs +
        repeatArt(
          3,
          (j) =>
            panel(5 + j * 37, 31, 36, 48, j === 1 ? cream : c, 9) +
            panel(5 + j * 37, 61, 36, 23, c, 7),
        ),
      p("M60 84Q-11 62 10 30Q29 3 60 24Q94 3 111 32Q127 62 60 84", c) +
        repeatArt(5, (j) =>
          line("M60 72L" + (18 + 21 * j) + " 28", "#fff9", 2),
        ) +
        base,
      panel(6, 27, 108, 52, cream, 16) + buttons + base + bolsters + arms,
      panel(12, 19, 96, 60, c, 12) +
        pair((j) => panel(17 + j * 44, 27, 42, 35, j ? cream : sea, 8)) +
        base +
        arms,
      r(10, 20, 100, 59, oak) +
        pillows +
        base +
        panel(5, 73, 110, 23, cream) +
        flower(59, 83, 0.95),
      shift(60, 45, 2.55, symbolArt(5)) + base + arms,
      panel(7, 22, 71, 57, c, 14) +
        base +
        books(77, 59) +
        r(73, 58, 40, 8, sand) +
        cushion(32, 49, 1.2, cream),
      shift(60, 46, 2.35, symbolArt(2)) + base + arms,
      e(60, 54, 55, 37, c) + e(60, 69, 51, 23, cream) + bolsters,
    ][i];
  } else if (k === 1 || k === 2) {
    const leaf = (x, y, a, z = 1, f = sea) =>
      shift(
        x,
        y,
        z,
        p("M0 0Q-19 -14 0 -34Q18 -14 0 0", f) +
          line("M0 -2V-27", "#276d60", 1.3),
        a,
      );
    const stem = (x, y) => line("M60 76L" + x + " " + y, "#347855", 3);
    if (k === 1)
      s = [
        stem(60, 26) +
          repeatArt(7, (j) =>
            leaf(
              60,
              30,
              -114 + j * 38,
              0.85 + (j % 2) * 0.3,
              j % 2 ? sea : "#47955c",
            ),
          ),
        repeatArt(7, (j) =>
          shift(
            60,
            74,
            1,
            line("M0 0V-44", "#437841", 2) +
              repeatArt(5, (a) => leaf(0, -a * 7 - 5, a % 2 ? 45 : -45, 0.42)),
            j * 20 - 60,
          ),
        ),
        repeatArt(
          3,
          (j) =>
            stem(31 + 29 * j, 32 + (j % 2) * 17) +
            leaf(37 + j * 25, 51 + (j % 2) * 8, 38 * j - 38, 1.35, "#309971"),
        ),
        repeatArt(5, (j) => leaf(60, 75, 16 * j - 32, 1.6 + (j % 2) * 0.45)),
        repeatArt(9, (j) =>
          leaf(
            60,
            71,
            22 * j - 88,
            0.92 - (j % 2) * 0.25,
            j % 2 ? "#68cdaa" : "#83ac63",
          ),
        ),
        repeatArt(
          3,
          (j) =>
            stem(26 + j * 34, 21) +
            repeatArt(4, (a) =>
              leaf(27 + j * 34, 32 + a * 13, 22 * a - 48, 0.64),
            ),
        ),
        repeatArt(
          3,
          (j) =>
            r(40 + j * 15, 11 + (j % 2) * 11, 8, 63, "#87bf4c") +
            repeatArt(3, (a) =>
              leaf(43 + j * 15, 27 + a * 14, j === 2 ? 60 : -55, 0.59),
            ),
        ),
        stem(60, 23) +
          repeatArt(6, (j) => leaf(60, 35 + j * 7, j % 2 ? 61 : -62, 0.99)),
        e(60, 49, 30, 29, sea) +
          repeatArt(3, (j) =>
            line("M60 21Q" + (23 + j * 37) + " 42 60 74", "#397558", 2),
          ) +
          flower(59, 20, 1),
        repeatArt(7, (j) =>
          shift(
            60,
            74,
            1,
            p("M-6 0L1 -53L6 0Z", j % 2 ? sea : "#499659"),
            j * 24 - 72,
          ),
        ),
        stem(60, 28) +
          repeatArt(5, (j) => leaf(60, 46 + (j % 2) * 13, 39 * j - 78, 1.25)),
        repeatArt(3, (j) =>
          p("M60 " + (4 + j * 16) + "l-31 31h62Z", "#38865f"),
        ),
      ][i];
    else {
      const petal = [
        "#f46b82",
        "#f89abb",
        "#af83e6",
        w,
        "#cc7ad5",
        "#fff3d0",
        "#9a9bea",
        gold,
        "#e86a71",
        "#fe98d6",
        "#ffb6ce",
        w,
      ][i];
      s = leaf(60, 71, -60, 0.93) + leaf(60, 71, 60, 0.93);
      const count = [3, 5, 7, 4, 3, 3, 3, 2, 3, 1, 6, 3][i];
      s += repeatArt(count, (j) => {
        const x = count === 1 ? 60 : 31 + (58 * j) / (count - 1),
          y = 22 + ((j + i) % 3) * 9;
        const blossom = [
          e(0, 0, 13, 13, petal) + line("M-9 -3Q0 11 8 -5Q-5 -14 -2 1", w, 2),
          p(
            "M-10 -11L-4 -5L0 -13L6 -5L10 -11Q13 18 0 15Q-13 18 -10 -11",
            petal,
          ),
          repeatArt(6, (a) => e(a % 2 ? 3 : -3, 15 - a * 5, 4, 5, petal)),
          flower(0, 0, 1.2),
          shift(0, 0, 4.3, bothWings(petal)) + e(0, 0, 4, 5, w),
          repeatArt(5, (a) =>
            shift(0, 0, 1, p("M0 0L-7 -9L0 -18L7 -9Z", petal), a * 72),
          ),
          repeatArt(7, (a) => shift(0, 0, 1, e(0, -8, 6, 6, petal), a * 51)) +
            flower(0, 0, 0.55),
          repeatArt(10, (a) => shift(0, 0, 1, e(0, -12, 4, 7, petal), a * 36)) +
            e(0, 0, 9, 9, oak),
          repeatArt(5, (a) => shift(0, 0, 1, e(0, -7, 8, 9, petal), a * 72)) +
            e(0, 0, 4, 4, gold),
          repeatArt(5, (a) =>
            shift(
              0,
              0,
              1.7,
              p("M0 0Q-12 -8 0 -20Q12 -8 0 0", petal),
              a * 34 - 68,
            ),
          ),
          flower(0, 0, 0.95).replaceAll("white", petal),
          p("M-10 -11Q14 -27 7 5L0 14Z", petal) + line("M1 1V-12", gold, 3),
        ][i];
        return stem(x, y) + shift(x, y, 1, blossom);
      });
    }
    s +=
      i % 3 === 0
        ? panel(37, 67, 46, 29)
        : i % 3 === 1
          ? p("M32 65H88L78 97H42Z", c)
          : e(60, 80, 28, 17, c);
    s += line("M39 73H81", "#fff9", 2);
  } else if (k === 3)
    s = shift(
      60,
      58,
      1,
      (i % 3 === 0
        ? e(0, 0, 38, 36, c)
        : r(-38, -32, 76, 64, c, i % 2 ? 15 : 4)) + icon(0, 0, 1.6),
      i % 2 ? 7 : -7,
    );
  else if (k === 4)
    s =
      panel(15, 5, 90, 90, c, i % 2 ? 9 : 2) +
      r(22, 12, 76, 76, cream) +
      icon(60, 50, 2);
  else if (k === 5)
    s =
      panel(30, 86, 60, 10) +
      r(55, 43, 10, 45, oak) +
      [e(60, 36, 35, 31, c), p("M36 6H84L101 66H19Z", c), panel(25, 7, 70, 57)][
        i % 3
      ] +
      icon(60, 36, 1.47);
  else if (k === 6)
    s = [
      e(60, 51, 44, 44, c) +
        e(60, 51, 36, 36, cream) +
        books(41, 57) +
        shelf(57),
      p("M10 95L32 8H88L110 95Z", c) +
        [30, 55, 80].map((y) => r(30, y, 60, 7, w)).join("") +
        books(39, 79),
      repeatArt(3, (j) =>
        shift(
          [38, 82, 60][j],
          [65, 65, 28][j],
          1,
          p("M-21 -11L0 -24L21 -11V11L0 24L-21 11Z", c) + e(0, 0, 15, 15, w),
        ),
      ),
      r(55, 8, 11, 88, c) +
        repeatArt(4, (j) =>
          line(
            "M60 " + (27 + j * 17) + "l" + (j % 2 ? 35 : -35) + " -18",
            oak,
            6,
          ),
        ),
      shelf(79) +
        repeatArt(
          3,
          (j) =>
            panel(16 + 30 * j, 40, 27, 38) +
            shift(29 + j * 30, 58, 0.6, symbolArt(j)),
        ),
      shelf(42) + shelf(78) + books(19, 42) + books(62, 78),
      panel(21, 6, 78, 90, c, 34) +
        r(30, 31, 60, 56, w) +
        shelf(60) +
        books(37, 60),
      p("M17 82L60 7L103 82") + shelf(79) + books(44, 79),
      legs +
        panel(7, 35, 106, 49) +
        pair(
          (j) =>
            r(13 + 49 * j, 41, 45, 36, blue) +
            line("M" + (20 + j * 49) + " 61l12 -14", w, 2),
        ),
      repeatArt(
        3,
        (j) =>
          panel([13, 61, 37][j], [51, 51, 7][j], 46, 42, c, 4) +
          flower([36, 84, 60][j], [72, 72, 28][j], 1),
      ),
      repeatArt(
        6,
        (j) =>
          panel(
            13 + (j % 3) * 32,
            24 + Math.floor(j / 3) * 33,
            31,
            31,
            j % 2 ? c : cream,
          ) + e(28 + (j % 3) * 32, 37 + Math.floor(j / 3) * 33, 4, 3, gold),
      ),
      side +
        [31, 59, 87]
          .map((y) => books(19, y) + books(54, y) + shelf(y))
          .join(""),
    ][i];
  else if (k === 7) {
    const seat = panel(27, 59, 66, 16),
      frame = pair((j) => r(31 + j * 49, 65, 8, 31, oak));
    s = [
      frame +
        seat +
        panel(31, 17, 58, 42) +
        line("M14 86Q60 106 106 86", oak, 5),
      frame + e(60, 44, 35, 42, c) + e(60, 49, 27, 33, w) + seat,
      p("M22 94L95 49M97 94L27 50") +
        seat +
        panel(30, 23, 60, 23) +
        pair((j) => r(28 + j * 60, 27, 5, 33, oak)),
      frame +
        r(35, 82, 51, 5, oak) +
        e(60, 49, 32, 15, c) +
        r(27, 49, 66, 20, c),
      frame +
        e(60, 43, 31, 35, sand) +
        repeatArt(5, (j) => line("M" + (41 + j * 10) + " 21v43", oak, 2)) +
        seat,
      frame +
        p("M30 62L21 6L45 24L60 4L74 24L99 6L89 62Z", gold) +
        seat +
        flower(60, 40, 1.25),
      frame +
        panel(30, 18, 60, 56) +
        pair((j) => e(26 + j * 68, 42, 12, 25, c)) +
        seat,
      p("M19 92L101 51M99 92L20 51") +
        panel(31, 12, 58, 53) +
        repeatArt(3, (j) => r(36 + j * 20, 14, 7, 48, w)) +
        seat,
      p("M50 9Q69 4 78 39C126 93 69 97 45 95C-4 94 23 39 50 9", c) +
        cushion(60, 62, 1, cream),
      p("M23 12H36V62H86L98 84") +
        panel(30, 18, 16, 45) +
        seat +
        e(41, 69, 27, 27, dark) +
        e(41, 69, 21, 21, cream) +
        e(41, 69, 7, 7, c) +
        e(97, 88, 8, 8, dark),
      r(54, 69, 12, 21, dark) +
        r(28, 86, 64, 8, dark) +
        panel(34, 12, 52, 44) +
        seat,
      legs +
        side +
        repeatArt(3, (j) => panel(5, 17 + j * 14, 110, 12)) +
        panel(4, 67, 112, 14, oak),
    ][i];
  } else if (k === 8) {
    const top = panel(5, 34, 110, 12);
    s = [
      r(51, 30, 18, 60, w) + e(60, 90, 30, 7, c) + e(60, 34, 55, 17, c),
      p("M18 95L88 41M102 95L32 41") + top + shelf(64),
      legs +
        panel(12, 39, 10, 56) +
        panel(98, 39, 10, 56) +
        e(60, 36, 55, 13, blue) +
        line("M35 39l20 -10", w, 3),
      side + shift(61, 42, 1, panel(-54, -6, 108, 12), -16) + shelf(79),
      pair((j) => r(13 + 82 * j, 39, 10, 57, dark)) +
        r(13, 72, 92, 5, dark) +
        top,
      pair((j) => r(17 + j * 76, 34, 10, 60, oak)) +
        top +
        e(30, 32, 17, 4, w) +
        e(90, 32, 17, 4, w),
      legs +
        panel(6, 58, 108, 15) +
        e(56, 44, 19, 13, sand) +
        e(55, 30, 8, 4, c) +
        p("M40 41L27 34L40 51", c),
      side +
        top +
        pair(
          (j) =>
            panel(13 + 48 * j, 48, 45, 22) + e(35 + 49 * j, 60, 3, 3, gold),
        ),
      line("M15 93L98 42M98 93L15 42", oak, 6) + top,
      legs +
        panel(3, 49, 114, 26) +
        repeatArt(12, (j) =>
          r(
            15 + (j % 6) * 15,
            32 + Math.floor(j / 6) * 11,
            15,
            11,
            j % 2 ? cream : dark,
            0,
          ),
        ),
      legs + top + panel(7, 42, 41, 52) + r(71, 45, 12, 49, oak),
      panel(11, 43, 98, 51) +
        top +
        pair((j) => r(17 + 46 * j, 51, 40, 35, cream)) +
        books(23, 85),
    ][i];
  } else if (k === 9)
    s = shift(
      60,
      74,
      1,
      '<g transform="scale(1 .42)">' +
        (i % 2
          ? r(-56, -48, 112, 96, c, 12) + r(-49, -40, 98, 80, cream, 9)
          : e(0, 0, 57, 47, c) + e(0, 0, 48, 39, cream)) +
        icon(0, 0, 2.2) +
        "</g>",
    );
  else if (k === 10) {
    const bed = panel(5, 53, 110, 36) + pillows + panel(7, 58, 106, 30);
    s = [
      bed +
        pair(
          (j) => e(27 + j * 66, 84, 12, 12, dark) + e(27 + j * 66, 84, 5, 5, w),
        ),
      p("M57 14L27 39H57Z", c) +
        line("M57 13V63", oak, 3) +
        pillows +
        p("M4 59H116L92 93H24Z", c),
      shift(60, 21, 0.87, symbolArt(5)) +
        bed +
        repeatArt(5, (j) => e(18 + j * 21, 81, 13, 11, w)),
      side +
        bed +
        panel(6, 15, 108, 17) +
        repeatArt(5, (j) => r(79, 30 + j * 12, 23, 5, oak)),
      shift(
        60,
        0,
        0.72,
        '<g transform="translate(-60 35)">' + side + bed + "</g>",
      ),
      panel(6, 19, 108, 66, c, 16) + bed + buttons,
      shift(60, 33, 2, symbolArt(2)) + bed,
      panel(15, 12, 90, 64) +
        repeatArt(3, (j) => flower(34 + j * 26, 29, 0.96)) +
        bed,
      bed +
        pair(
          (j) =>
            panel(9 + j * 52, 72, 50, 21, cream) +
            e(34 + j * 52, 83, 3, 3, gold),
        ),
      pair(
        (j) =>
          panel(7 + j * 83, 22, 24, 62) +
          p("M" + (5 + j * 83) + " 23l14 -20l14 20Z", coral),
      ) + bed,
      repeatArt(8, (j) => r(14 + j * 12, 22, 10, 49, oak)) + bed,
      shift(60, 30, 1.8, symbolArt(3)) + bed,
    ][i];
  } else
    s =
      (i % 2 ? panel(21, 9, 78, 82) : e(60, 50, 44, 44, c)) +
      e(60, 50, 34, 34, cream) +
      icon(60, 61, 0.94) +
      line("M60 25V50L79 40", dark, 3) +
      e(60, 50, 4, 4, gold);
  return svg(s);
}
