const collections = {
  Brinquedos: [
    "Bola",
    "Pipa",
    "Robô",
    "Tambor",
    "Carrinho",
    "Trem",
    "Castelo",
    "Foguete",
    "Pião",
    "Cubos",
  ],
  Escola: [
    "Mochila",
    "Lápis",
    "Tesoura",
    "Caderno",
    "Régua",
    "Globo",
    "Tintas",
    "Estojo",
    "Calculadora",
    "Relógio",
  ],
  Jardim: [
    "Regador",
    "Cacto",
    "Girassol",
    "Cogumelo",
    "Cerca",
    "Fonte",
    "Bonsai",
    "Sementes",
    "Casinha de pássaro",
    "Vaso",
  ],
  Banho: [
    "Banheira",
    "Chuveiro",
    "Toalhas",
    "Sabonete",
    "Xampu",
    "Escova",
    "Patinho",
    "Pia de banho",
    "Perfume",
    "Cesto",
  ],
  Bichinhos: [
    "Caminha",
    "Casinha pet",
    "Ração",
    "Osso",
    "Coleira",
    "Arranhador",
    "Aquário",
    "Novelo",
    "Bebedouro",
    "Pegada",
  ],
  Lanches: [
    "Sorvete",
    "Bolo",
    "Rosquinha",
    "Biscoito",
    "Pizza",
    "Suco",
    "Picolé",
    "Sanduíche",
    "Panqueca",
    "Cupcake",
  ],
};
const extraGroups = Object.keys(collections);
groups.push(...extraGroups);
const smallThings = Object.values(collections).flat();
const largeThings = [
  "Banheira",
  "Chuveiro",
  "Pia de banho",
  "Casinha pet",
  "Arranhador",
  "Fonte",
  "Cerca",
  "Castelo",
  "Aquário",
];
function collectionArt(n, c) {
  const pink = "#f67aa6",
    leaf = "#51b77b",
    milk = "#fff4cf",
    sky = "#8adaef",
    brown = "#a66344",
    biscuit = "#ecad66";
  const series = (a, f) => a.map(f).join("");
  const wheels = pair(
    (i) => e(33 + 54 * i, 79, 12, 12, dark) + e(33 + 54 * i, 79, 5, 5, w),
  );
  const eyes =
    pair((i) => e(48 + i * 24, 41, 4, 5, dark)) + p("M54 50Q60 57 66 50");
  const sprig = p(
    "M60 44Q38 41 33 20Q55 17 60 44Q64 12 89 15Q85 43 60 44",
    leaf,
  );
  const tier = (y, k) => r(19, y, 82, 13, k);
  const handle = p("M45 21C45 1 75 1 75 21");
  const bottle =
    r(50, 8, 20, 21, milk) + r(35, 26, 50, 66, c, 11) + flower(60, 57, 1.3);
  const stem = r(57, 34, 6, 57, wood);
  const tray = e(60, 81, 52, 13, sky);
  const toy = {
    Bola: () =>
      e(60, 51, 43, 43, c) + p("M60 8Q24 46 60 94M60 8Q96 46 60 94M17 51H103"),
    Pipa: () =>
      line("M59 71Q96 73 69 95", dark, 2) +
      p("M60 4L96 32L60 77L24 32Z", c) +
      p("M24 32H96L60 4V77", gold) +
      bow(77, 85, pink, 0.55),
    Robô: () =>
      r(54, 11, 12, 19, wood) +
      e(60, 11, 7, 7, gold) +
      r(33, 50, 54, 37, c) +
      pair(
        (i) =>
          r(19 + i * 68, 51, 14, 26, sky) + r(36 + i * 33, 82, 15, 15, dark),
      ) +
      r(24, 22, 72, 35, c) +
      eyes +
      flower(60, 70, 0.82),
    Tambor: () =>
      r(20, 39, 80, 51, c) +
      p("M22 44L36 85L52 43L67 85L84 42L98 85", gold) +
      e(60, 38, 41, 11, milk) +
      line("M23 7L72 34M99 8L51 35", wood, 5),
    Carrinho: () =>
      r(30, 21, 57, 50, c, 17) +
      r(39, 27, 39, 24, sky) +
      r(8, 48, 104, 31, c, 12) +
      wheels,
    Trem: () =>
      r(18, 28, 16, 31, dark) +
      r(53, 15, 51, 60, c) +
      r(62, 23, 30, 22, sky) +
      r(48, 8, 61, 11, wood) +
      r(10, 49, 94, 29, c) +
      wheels,
    Castelo: () =>
      r(23, 42, 74, 52, c) +
      pair(
        (i) =>
          r(12 + 70 * i, 32, 25, 63, milk) +
          p("M" + (8 + 70 * i) + " 33l16 -29l17 29Z", c),
      ) +
      r(47, 58, 26, 36, wood, 12),
    Foguete: () =>
      p("M46 56L23 83H96L74 56", c) +
      p("M60 4Q28 39 44 79H76Q92 39 60 4", milk) +
      e(60, 43, 13, 13, c) +
      p("M51 79L60 98L69 79", gold),
    Pião: () =>
      r(55, 13, 10, 24, wood) +
      p("M18 42Q60 -2 102 42L60 94Z", c) +
      e(60, 43, 42, 12, gold) +
      line("M38 65H82", w, 4),
    Cubos: () =>
      r(16, 48, 44, 44, c) +
      r(60, 48, 44, 44, gold) +
      r(38, 5, 44, 44, sky) +
      flower(60, 27, 1) +
      flower(39, 70, 1) +
      flower(82, 70, 1),
    Mochila: () =>
      handle +
      r(24, 17, 72, 77, c, 19) +
      r(31, 53, 58, 33, milk) +
      pullZip() +
      flower(60, 35, 1),
    Lápis: () =>
      p("M9 88L19 61L81 5L104 27L40 83Z", c) +
      p("M9 88L19 61L40 83Z", milk) +
      line("M35 65L81 22", w, 4),
    Tesoura: () =>
      p("M43 71L90 7L86 33L54 74M74 73L28 7L34 33L64 75", sky) +
      pair((i) => e(40 + i * 40, 75, 16, 18, c) + e(40 + i * 40, 75, 8, 10, w)),
    Caderno: () =>
      r(25, 7, 70, 86, c) +
      r(38, 24, 44, 29, w) +
      line("M45 35H75M45 44H64", dark, 2) +
      series([20, 34, 48, 62, 76], (y) => r(19, y, 13, 5, gold)),
    Régua: () =>
      r(7, 31, 106, 38, c) +
      series([16, 27, 38, 49, 60, 71, 82, 93, 104], (x, i) =>
        line("M" + x + " 33v" + (i % 2 ? 9 : 18), dark, 2),
      ),
    Globo: () =>
      stem +
      r(32, 87, 56, 9, c) +
      e(60, 41, 36, 36, sky) +
      p("M33 24L51 13L66 24L53 37L72 46L60 70L49 53L43 38Z", leaf),
    Tintas: () =>
      e(60, 54, 51, 36, milk) +
      series(colors.slice(0, 6), (x, i) =>
        e(26 + (i % 3) * 32, 43 + Math.floor(i / 3) * 23, 10, 10, i ? x : c),
      ),
    Estojo: () => r(8, 30, 104, 47, c, 16) + pullZip() + flower(60, 47, 0.95),
    Calculadora: () =>
      r(25, 4, 70, 92, c) +
      r(34, 12, 52, 19, sky) +
      series(Array.from({ length: 9 }), (_, i) =>
        r(35 + (i % 3) * 19, 39 + Math.floor(i / 3) * 17, 12, 12, w, 2),
      ),
    Relógio: () =>
      e(60, 50, 45, 45, c) +
      e(60, 50, 37, 37, w) +
      line("M60 21V50L80 61", dark, 5) +
      e(60, 50, 4, 4, gold),
    Regador: () =>
      e(87, 55, 22, 21, "none") +
      p("M36 59L8 28L9 45L36 80", c) +
      r(30, 29, 58, 59, c) +
      flower(59, 60, 1),
    Cacto: () =>
      r(48, 7, 24, 65, leaf, 13) +
      r(29, 34, 21, 23, leaf) +
      r(69, 22, 20, 26, leaf) +
      r(35, 63, 50, 32, c) +
      flower(59, 15, 0.85),
    Girassol: () =>
      stem +
      sprig +
      series(
        [0, 60, 120, 180, 240, 300],
        (a) =>
          '<g transform="rotate(' +
          a +
          ' 60 35)">' +
          e(60, 16, 10, 14, gold) +
          "</g>",
      ) +
      e(60, 35, 15, 15, c),
    Cogumelo: () =>
      r(42, 41, 36, 53, milk, 12) +
      p("M10 55Q60 -39 110 55Z", c) +
      e(52, 29, 8, 8, w) +
      e(76, 43, 6, 6, w),
    Cerca: () =>
      tier(38, wood) +
      tier(66, wood) +
      series([11, 33, 55, 77, 99], (x) => r(x, 20, 13, 73, c)),
    Fonte: () =>
      stem +
      e(60, 79, 53, 17, c) +
      e(60, 73, 50, 14, sky) +
      e(60, 43, 31, 10, c) +
      line("M60 41Q41 1 25 29M60 41Q74 1 97 28M60 34V7", sky, 5),
    Bonsai: () =>
      stem +
      e(41, 38, 31, 19, leaf) +
      e(76, 26, 27, 18, leaf) +
      e(83, 54, 21, 14, leaf) +
      r(25, 75, 70, 19, c),
    Sementes: () =>
      r(26, 12, 68, 78, c) +
      r(27, 16, 66, 11, wood) +
      e(60, 56, 24, 24, milk) +
      flower(60, 56, 1.3),
    "Casinha de pássaro": () =>
      stem +
      r(32, 29, 56, 46, wood) +
      p("M17 34L60 5L101 34Z", c) +
      e(60, 49, 12, 12, dark) +
      pullZip(),
    Vaso: () =>
      sprig +
      p("M37 40H83Q71 53 88 68Q96 97 60 95Q24 97 32 68Q49 53 37 40", c) +
      flower(60, 72, 1.1),
    Banheira: () =>
      pair((i) => e(29 + i * 62, 86, 7, 8, wood)) +
      p("M7 40H113L93 83H27Z", c) +
      tier(32, w) +
      series([32, 48, 63, 77], (x, i) => e(x, 29 - (i % 2) * 13, 12, 12, sky)),
    Chuveiro: () =>
      line("M34 94V18Q34 3 62 15V25", dark, 5) +
      p("M43 37Q62 4 84 37Z", c) +
      series([49, 63, 77], (x) => line("M" + x + " 45v34", sky, 4)),
    Toalhas: () => tier(74, c) + tier(58, milk) + tier(42, pink) + tier(26, c),
    Sabonete: () =>
      tray +
      r(21, 38, 78, 38, c, 16) +
      e(56, 51, 16, 7, w) +
      e(82, 23, 10, 10, sky),
    Xampu: () => bottle,
    Escova: () =>
      r(48, 11, 24, 84, c) +
      series([17, 23, 29, 35], (y) => r(70, y, 18, 5, w)),
    Patinho: () =>
      e(57, 65, 41, 24, gold) +
      e(77, 34, 23, 23, gold) +
      e(83, 31, 4, 4, dark) +
      e(100, 42, 13, 6, c) +
      e(45, 63, 20, 12, c),
    "Pia de banho": () =>
      r(44, 46, 32, 49, c) +
      p("M60 34V10H76V19") +
      p("M10 36H110Q60 99 10 36", w) +
      tier(26, sky),
    Perfume: () =>
      r(43, 6, 34, 19, gold) +
      e(60, 59, 37, 35, c) +
      bow(60, 28, pink) +
      flower(60, 61, 1.4),
    Cesto: () =>
      handle +
      r(20, 20, 80, 71, c) +
      series([36, 52, 68], (y) => line("M29 " + y + "h62", w, 6)),
    Caminha: () =>
      e(60, 65, 55, 25, c) + e(60, 58, 45, 16, milk) + flower(60, 58, 1),
    "Casinha pet": () =>
      r(19, 34, 82, 61, c) +
      p("M9 39L60 5L111 39Z", wood) +
      r(39, 47, 42, 48, dark, 19),
    Ração: () =>
      e(60, 50, 34, 15, brown) +
      p("M25 48H95L108 85H12Z", c) +
      flower(60, 65, 1),
    Osso: () =>
      p(
        "M28 38C0 11 -1 58 17 51C-1 78 34 92 30 61H90C88 89 121 76 103 51C122 39 101 11 90 38Z",
        c,
      ),
    Coleira: () =>
      e(60, 43, 49, 25, c) + e(60, 36, 43, 18, milk) + e(60, 74, 13, 13, gold),
    Arranhador: () =>
      r(42, 21, 34, 64, wood) +
      tier(9, c) +
      tier(80, c) +
      series([31, 42, 53, 64], (y) => line("M43 " + y + "l31 6", w, 3)),
    Aquário: () =>
      r(10, 20, 100, 68, sky) +
      tier(10, c) +
      tier(82, c) +
      p("M71 50L91 33V66Z", gold) +
      e(53, 50, 24, 15, gold) +
      e(42, 47, 3, 3, dark),
    Novelo: () =>
      e(56, 52, 40, 40, c) +
      line("M28 29L77 78M40 20L86 66M20 41L63 84M61 14Q96 74 112 85", w, 3),
    Bebedouro: () => bottle + tray,
    Pegada: () =>
      e(60, 65, 30, 24, c) +
      series([21, 46, 74, 99], (x, i) =>
        e(x, i === 0 || i === 3 ? 43 : 23, 10, 14, c),
      ),
    Sorvete: () =>
      p("M35 43H85L60 96Z", biscuit) +
      e(60, 33, 29, 27, c) +
      e(60, 10, 7, 7, pink),
    Bolo: () =>
      tray +
      r(20, 38, 80, 42, biscuit) +
      r(20, 51, 80, 9, milk) +
      tier(29, c) +
      e(60, 20, 10, 10, pink),
    Rosquinha: () =>
      e(60, 57, 44, 33, biscuit) +
      e(60, 49, 44, 30, c) +
      e(60, 49, 14, 10, milk) +
      flower(32, 44, 0.58),
    Biscoito: () =>
      e(60, 53, 41, 40, biscuit) +
      series([35, 49, 73, 86, 62], (x, i) =>
        e(x, i === 4 ? 76 : i % 2 ? 36 : 56, 5, 5, brown),
      ),
    Pizza: () =>
      p("M13 22Q60 1 107 22L60 94Z", gold) +
      line("M15 20Q60 1 105 20", brown, 7) +
      e(44, 37, 9, 9, pink) +
      e(73, 32, 10, 10, pink) +
      e(59, 60, 8, 8, pink),
    Suco: () =>
      line("M60 60L73 5H91", pink, 5) +
      p("M32 27H88L79 92H41Z", sky) +
      p("M37 42H83L77 89H43Z", c) +
      e(35, 28, 15, 15, gold),
    Picolé: () =>
      stem + r(35, 7, 50, 65, c, 16) + line("M47 27V51M70 27V51", milk, 4),
    Sanduíche: () =>
      tier(65, biscuit) +
      tier(51, leaf) +
      tier(40, pink) +
      p("M19 39Q60 -9 101 39Z", biscuit),
    Panqueca: () =>
      tray +
      tier(61, biscuit) +
      tier(47, biscuit) +
      tier(33, biscuit) +
      e(60, 32, 27, 8, brown) +
      r(49, 21, 22, 10, gold),
    Cupcake: () =>
      p("M27 47H93L81 93H39Z", c) +
      r(21, 35, 78, 19, milk) +
      r(31, 21, 58, 17, milk) +
      e(60, 14, 10, 10, pink),
  };
  function pullZip() {
    return r(35, 62, 50, 4, gold);
  }
  return svg(toy[n]());
}
function moreMenu() {
  return collections[groups[tab]]
    .map((n, i) =>
      btn(
        collectionArt(n, colors[i % 8]) +
          n +
          (allowed(n) ? "" : " · " + rooms[onlyHere[n][0]]),
        "placeMore(" + i + ")",
      ),
    )
    .join("");
}
function placeMore(i) {
  const a = room().stuff,
    n = collections[groups[tab]][i];
  if (!checkLocation(n)) return;
  a.push(
    item(
      n,
      25 + (a.length % 4) * 16,
      82,
      largeThings.includes(n) ? 36 : 21,
      i % 8,
    ),
  );
  sel = a.length - 1;
  award(4);
  checkDecor();
}
function dailySet() {
  const now = new Date(),
    day = Math.floor(
      Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000,
    );
  return [0, 2, 4].map((offset, j) => {
    const category = extraGroups[(day + offset) % 6];
    return [
      category,
      collections[category].filter((n) => !onlyHere[n])[
        (Math.floor(day / 3) + j * 3) %
          collections[category].filter((n) => !onlyHere[n]).length
      ],
    ];
  });
}
function checkDecor() {
  const a = room().stuff;
  if (
    state.decor === today() ||
    !dailySet().every(([, n]) => a.some((o) => o.n === n))
  )
    return;
  state.decor = today();
  state.points = (state.points || 0) + 15;
  pop(1000);
  draw();
  modal(
    "<h2>✨ +15 pontos!</h2><p>Você reuniu os três objetos do dia! Amanhã tem uma nova combinação.</p>" +
      btn("Brincar", "book.close()", true),
  );
}
function dailyPanel() {
  if (state.decor === today())
    return "<p>✓ Desafio de decoração concluído • +15</p>";
  return (
    "<h3>Desafio de decoração • +15</h3><p>Junte os três objetos neste cômodo. Toque para abrir cada coleção.</p>" +
    dailySet()
      .map(([f, n]) =>
        btn(
          (room().stuff.some((o) => o.n === n) ? "✓ " : "") + n + " · " + f,
          "book.close();change(" + groups.indexOf(f) + ")",
        ),
      )
      .join("")
  );
}
function edible(n) {
  return (
    treats.includes(n) ||
    collections.Lanches.includes(n) ||
    [4, 5].includes(bistro[n]?.[0])
  );
}
function directory() {
  modal(
    '<div class="shop"><h2>Minhas coleções</h2><div class="samples">' +
      groups
        .map((x, i) =>
          btn(navLabel(x, i), "book.close();change(" + i + ")", i === tab),
        )
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      "</div>",
  );
}
