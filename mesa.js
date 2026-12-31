const bistro = {};
const dining = {
  "Mesas de jantar":
    "Quadrada de madeira|Quadrada de vidro|Quadrada retrô|Quadrada com toalha|Redonda de madeira|Redonda de vidro|Redonda floral|Redonda de café|Oval de família|Mesa de festa",
  "Cadeiras novas":
    "Cadeira estofada|Cadeira de palha|Cadeira de metal|Cadeira de princesa|Cadeira de coelho|Cadeira de flor|Cadeira transparente|Cadeira de jantar",
  Louças:
    "Copo de água|Copo de suco|Taça|Caneca|Xícara|Garrafa|Jarra|Prato|Tigela|Prato floral|Pires|Marmita",
  Talheres:
    "Garfo|Colher|Faca de mesa|Colher de chá|Talheres de jantar|Hashis|Concha|Espátula",
  Refeições:
    "Ovo frito|Macarrão|Arroz e feijão|Sopa|Salada|Tapioca|Açaí|Pão de queijo|Hambúrguer|Batata frita|Sushi|Bolo de morango",
  Pomar: "Manga|Coco|Kiwi|Limão|Mirtilos|Cerejas|Mamão|Pêssego|Pitaya|Maracujá",
  Retratos:
    "Foto de coração|Foto da Angelina|Foto da praia|Foto do gato|Foto de família|Foto de festa",
  "Hora de brincar":
    "Estilingue de brinquedo|Ioiô|Casinha de bonecas|Cavalinho|Caminhão|Xilofone|Ursinho panda|Bola de praia|Bambolê|Lousa mágica",
  "Eletros novos":
    "Geladeira de uma porta|Geladeira com freezer|Geladeira compacta|Micro-ondas digital|Micro-ondas retrô|Liquidificador clássico|Liquidificador portátil|Batedeira|Air fryer|Máquina de pão",
};
Object.entries(dining).forEach(([f, s], k) => {
  const entries = s.split("|");
  families.push(f);
  sections[f] = entries;
  lists[0].push(...entries);
  entries.forEach((n, i) => {
    bistro[n] = [k, i];
    normal[n] = [36, 30, 15, 14, 17, 15, 20, 23, i < 3 ? 48 : 21][k];
  });
  if (k === 8) {
    limit(entries, 2);
    powers.push(...entries);
  }
});
function roomShortcuts() {
  const ids = [
    ["Dormitório", "Almofadas"],
    ["Sofás especiais", "Galeria"],
    ["Eletros novos", "Louças", "Talheres", "Refeições", "Pomar"],
    ["Mesinhas", "Nichos"],
    ["Veículos"],
    ["Iluminação"],
    ["Quintal", "Parquinho", "Folhagens"],
    ["SalaDeAula"],
  ][state.room];
  return (
    (state.room === 6
      ? btn("Fachada", "facadeMenu()") + btn("Céu", "skyOptions()")
      : "") +
    ids
      .map((f) =>
        btn(
          f === "SalaDeAula" ? "Sala de aula" : f,
          "catalog(" + families.indexOf(f) + ")",
          true,
        ),
      )
      .join("")
  );
}
function bistroArt(n, c) {
  const [k, i] = bistro[n],
    blue = "#9ce2fb",
    milk = "#fff5d9",
    green = "#6abc54",
    red = "#f2505c",
    steel = "#c7dbe9",
    orange = "#ffab33",
    brown = "#91523c";
  const plate = e(60, 68, 54, 25, c) + e(60, 66, 44, 19, w);
  const bowl =
    p("M12 49H108Q97 95 60 94Q22 95 12 49", c) + e(60, 49, 48, 14, milk);
  const straw = line("M62 55L73 7H94", red, 5);
  const two = (fn) => pair((j) => fn(31 + 58 * j));
  const feet = two((x) => r(x, 36, 7, 59, wood));
  const fruit = (a, b, col) =>
    e(60, 53, a, b, col) +
    p("M60 22Q62 4 85 8Q76 25 60 22", green) +
    line("M39 49L43 42", "#fff9", 4);
  const fork = line("M60 9V90M45 9V37H75V9", steel, 6) + r(55, 47, 10, 47, c);
  const spoon = e(60, 25, 17, 22, steel) + r(56, 45, 8, 50, c);
  const knife = p("M63 5Q37 14 41 50H63Z", steel) + r(50, 47, 14, 48, c);
  const foods = (count, f) =>
    repeatArt(count, (j) =>
      f(30 + (j % 4) * 19, 38 + Math.floor(j / 4) * 15, j),
    );
  let s = "";
  if (k === 0) {
    let panel = [wood, blue, c, milk][i % 4];
    s =
      (i % 2
        ? r(54, 36, 12, 53, c) + e(60, 89, 32, 7, wood)
        : feet + line("M35 72H91", wood, 5)) +
      (i < 4
        ? p("M19 19H101L111 50H9Z", panel) + r(9, 47, 102, 10, c, 2)
        : e(60, 41, i === 8 ? 58 : 48, 25, c) +
          e(60, 35, i === 8 ? 58 : 48, 23, panel));
    if (i === 3)
      s += p("M9 46H111V70L98 62L83 70L67 62L52 70L35 62L20 70L9 62Z", c);
    if (i === 6 || i === 3) s += flower(60, 32, 1.15);
    if (i === 7) s += e(60, 30, 15, 6, w) + r(50, 14, 20, 16, c);
    if (i === 9) s += repeatArt(5, (j) => e(26 + j * 16, 33, 7, 7, colors[j]));
  } else if (k === 1) {
    s =
      pair((j) => r(33 + 47 * j, 48, 7, 49, i === 2 ? steel : wood)) +
      [
        r(27, 9, 66, 53, c, 16),
        r(29, 8, 62, 54, wood) +
          repeatArt(6, (j) => line("M" + (35 + 10 * j) + " 12v45", milk, 2)),
        repeatArt(4, (j) => r(31 + 16 * j, 16, 9, 44, steel)) +
          r(29, 12, 62, 9, c),
        p("M30 58L22 10L47 25L60 4L75 25L98 10L90 58Z", c) +
          e(60, 33, 7, 7, gold),
        pair((j) => e(45 + 30 * j, 25, 10, 23, milk)) + e(60, 46, 32, 21, c),
        shift(60, 32, 2, symbolArt(10)),
        r(28, 8, 64, 58, "#91e4ff88", 18) + line("M41 39L58 19", w, 3),
        pair((j) => r(33 + j * 47, 9, 8, 46, wood)) +
          repeatArt(3, (j) => r(34, 12 + j * 14, 53, 9, c)),
      ][i] +
      r(25, 56, 70, 16, c);
  } else if (k === 2)
    s = [
      r(35, 12, 50, 80, blue) + r(38, 43, 44, 45, c) + line("M44 23V73", w, 4),
      straw +
        p("M27 26H93L82 92H38Z", blue) +
        p("M33 45H87L79 87H41Z", orange) +
        e(31, 31, 14, 14, gold),
      r(55, 42, 10, 44, steel) +
        e(60, 88, 24, 6, steel) +
        p("M33 8H87Q92 61 60 60Q27 61 33 8", c),
      e(89, 47, 18, 19, "none") + r(23, 17, 60, 71, c) + flower(52, 49, 1.4),
      e(60, 87, 48, 9, w) +
        e(91, 52, 14, 15, "none") +
        r(26, 33, 61, 49, c, 14) +
        e(56, 34, 30, 7, brown),
      r(48, 9, 24, 24, c) + r(35, 26, 50, 68, blue) + r(35, 41, 50, 32, c),
      e(85, 49, 23, 26, "none") +
        p("M18 15H86V87H30V32Z", blue) +
        r(35, 47, 46, 36, c),
      plate,
      bowl,
      plate + flower(60, 66, 1.5),
      e(60, 60, 49, 22, w) + e(60, 60, 30, 13, c),
      r(10, 20, 100, 65, c, 13) + pair((j) => r(16 + 48 * j, 27, 41, 51, milk)),
    ][i];
  else if (k === 3)
    s = [
      fork,
      spoon,
      knife,
      shift(19, 20, 0.7, spoon),
      shift(-17, 7, 0.85, fork) +
        shift(16, 7, 0.85, knife) +
        shift(49, 7, 0.85, spoon),
      line("M22 89L66 6M44 94L89 12", wood, 6),
      line("M75 8L53 61", c, 7) + e(50, 72, 25, 17, steel),
      r(55, 41, 10, 50, c) +
        r(37, 7, 46, 44, steel) +
        repeatArt(3, (j) => line("M" + (47 + j * 13) + " 14v28", dark, 2)),
    ][i];
  else if (k === 4)
    s = [
      plate + e(55, 54, 30, 21, w) + e(58, 53, 13, 12, gold),
      bowl +
        repeatArt(6, (j) =>
          line("M24 " + (33 + j * 3) + "q17 -20 35 0t36 0", gold, 3),
        ) +
        e(61, 30, 16, 9, red),
      plate +
        e(38, 55, 21, 15, w) +
        e(78, 56, 19, 14, brown) +
        e(59, 39, 10, 8, green),
      bowl + e(60, 47, 44, 12, orange) + e(65, 43, 7, 6, green),
      bowl + foods(8, (x, y, j) => e(x, y, 11, 11, j % 3 ? green : red)),
      plate + p("M18 69Q60 -10 102 69Z", milk) + line("M26 65H96", orange, 4),
      bowl +
        e(60, 45, 44, 13, "#612867") +
        foods(4, (x) => e(x, 42, 8, 7, gold)),
      plate + foods(8, (x, y) => e(x, y + 8, 11, 11, "#ffce72")),
      r(15, 65, 90, 19, wood) +
        r(16, 51, 88, 15, brown) +
        r(17, 42, 86, 9, green) +
        p("M15 40Q60 -18 105 40Z", wood),
      repeatArt(7, (j) => r(25 + j * 10, 10 + (j % 2) * 9, 9, 55, gold)) +
        p("M20 44H100L90 91H30Z", red),
      plate +
        foods(
          4,
          (x) =>
            r(x - 9, 42, 18, 28, dark) +
            e(x, 42, 9, 7, w) +
            e(x, 42, 4, 3, orange),
        ),
      plate +
        r(21, 31, 78, 40, milk) +
        r(21, 45, 78, 9, "#fa7bb3") +
        repeatArt(4, (j) => e(32 + j * 18, 26, 9, 10, red)),
    ][i];
  else if (k === 5)
    s = [
      fruit(26, 39, orange),
      fruit(33, 35, brown) + e(60, 52, 26, 26, w),
      fruit(34, 33, green) +
        e(60, 53, 11, 13, w) +
        repeatArt(10, (j) => shift(60, 53, 1, e(0, 18, 2, 3, dark), j * 36)),
      fruit(38, 26, gold),
      foods(8, (x, y) => e(x, y + 10, 12, 12, "#6661ae")),
      p("M35 64Q69 43 60 11L89 68") + two((x) => e(x, 70, 20, 20, red)),
      fruit(28, 40, orange) + e(60, 52, 11, 27, brown),
      fruit(35, 31, "#ff9282") + line("M60 25Q47 51 60 75", red, 2),
      fruit(31, 38, "#fa7bb3") +
        e(60, 51, 24, 28, w) +
        foods(3, (x) => e(x + 8, 54, 2, 2, dark)),
      fruit(34, 34, orange) +
        e(60, 53, 25, 26, gold) +
        foods(8, (x, y) => e(x, y, 3, 3, brown)),
    ][i];
  else if (k === 6)
    s =
      r(22, 87, 76, 8, wood) +
      (i % 2
        ? e(60, 47, 41, 43, c) + e(60, 47, 35, 37, milk)
        : r(14, 6, 92, 82, c) + r(20, 12, 80, 70, w)) +
      (i === 1
        ? '<image href="' +
          asset("face.png") +
          '" x="27" y="15" width="66" height="66"/>'
        : i === 4
          ? two((x) => e(x, 45, 15, 16, brown)) + e(60, 57, 14, 15, wood)
          : shift(60, 49, 1.7, symbolArt([3, 0, 11, 2, 7, 5][i])));
  else if (k === 7)
    s = [
      line("M59 90V52L31 13M59 52L89 13", wood, 10) +
        line("M31 13Q61 49 89 13", c, 3),
      line("M36 5Q75 19 60 50", dark, 2) +
        e(60, 62, 29, 29, c) +
        e(60, 62, 11, 11, gold),
      r(20, 31, 80, 61, c) +
        p("M8 34L60 4L112 34Z", "#fa7bb3") +
        two((x) => r(x - 4, 44, 14, 16, blue)) +
        r(50, 65, 20, 27, w),
      line("M12 82Q61 103 108 82", wood, 6) +
        feet +
        e(60, 58, 38, 16, c) +
        r(70, 21, 21, 39, c) +
        e(89, 27, 22, 13, c),
      r(5, 24, 63, 52, c) +
        r(68, 44, 46, 33, gold) +
        two((x) => e(x, 78, 12, 12, dark)),
      repeatArt(7, (j) => r(6 + j * 16, 8 + j * 4, 14, 82 - j * 8, colors[j])),
      pet("Panda", c).replace(/^<svg[^>]*>|<\/svg>$/g, ""),
      e(60, 50, 44, 44, c) +
        p("M60 6Q8 49 60 94Q107 56 60 6Z", gold) +
        e(60, 49, 9, 9, w),
      e(60, 51, 49, 32, "none").replace(
        'fill="none"',
        'fill="none" stroke="' + c + '" stroke-width="7"',
      ),
      r(8, 13, 104, 79, c) +
        r(17, 21, 86, 54, w) +
        flower(60, 46, 2) +
        two((x) => e(x, 83, 6, 6, gold)),
    ][i];
  else
    s = [
      r(31, 5, 58, 90, c) + r(37, 29, 6, 39, steel) + flower(64, 22, 0.8),
      r(27, 4, 66, 91, c) + r(30, 68, 60, 24, steel) + r(33, 16, 7, 26, steel),
      r(23, 31, 74, 62, c, 12) + r(30, 41, 29, 6, steel),
      r(4, 21, 112, 65, c) +
        r(11, 30, 66, 47, dark) +
        r(82, 30, 27, 15, green) +
        foods(2, (x, y, j) => e(87 + j * 16, 61, 5, 5, w)),
      r(7, 20, 106, 66, c, 17) +
        r(15, 28, 59, 49, blue, 12) +
        pair((j) => e(93, 40 + j * 24, 8, 8, w)),
      r(34, 62, 52, 32, c) +
        p("M29 12H91L80 62H40Z", blue) +
        r(24, 6, 72, 9, dark) +
        e(60, 77, 8, 8, w),
      r(40, 8, 40, 80, blue, 13) + r(40, 58, 40, 36, c) + e(60, 76, 6, 6, w),
      r(28, 82, 72, 11, c) +
        r(77, 22, 20, 63, c) +
        r(15, 12, 85, 27, c) +
        line("M42 37V60", dark, 3) +
        p("M12 54H76Q74 86 44 86Q15 88 12 54", steel),
      r(21, 9, 78, 84, c, 19) +
        r(30, 21, 60, 21, dark) +
        r(33, 51, 54, 29, steel) +
        r(53, 52, 14, 36, dark),
      r(15, 21, 90, 71, c, 12) +
        r(24, 10, 72, 29, dark) +
        e(60, 61, 22, 14, wood),
    ][i];
  return svg(s);
}
