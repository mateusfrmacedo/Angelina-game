const outdoor = [
  "Piscina oval",
  "Piscina de azulejo",
  "Piscina redonda",
  "Guarda-sol",
  "Espreguiçadeira",
  "Árvore de maçãs",
  "Poste",
  "Balanço de jardim",
  "Boia",
  "Caixa de correio",
  "Caminho",
  "Escorregador",
];
limit(outdoor, 6);
sections.Quintal = outdoor;
families.unshift("Quintal");
lists[0].push(...outdoor);
outdoor.forEach(
  (n, i) => (normal[n] = [43, 45, 37, 35, 29, 43, 36, 39, 15, 22, 25, 38][i]),
);
function outdoorArt(n, c) {
  const water = "#65d9f4",
    green = "#6fb64e",
    sand = "#ffd8a3";
  const wave = line("M30 70q8 -6 16 0t16 0m6 -7q9 -5 18 0", w, 2);
  const steps = line(
    "M66 55V37Q71 27 76 36M83 55V37Q88 27 93 36M66 43H83M66 51H83",
    dark,
    3,
  );
  return svg(
    [
      e(60, 69, 57, 29, c) +
        e(60, 63, 55, 27, w) +
        e(60, 64, 49, 21, water) +
        wave +
        steps,
      r(5, 32, 110, 66, c) +
        r(9, 30, 102, 61, w) +
        r(15, 36, 90, 48, water) +
        wave +
        steps,
      e(60, 60, 45, 38, c) +
        e(60, 54, 44, 35, w) +
        e(60, 54, 39, 29, water) +
        wave,
      r(57, 31, 6, 64, wood) +
        p("M6 47Q60 -35 114 47Z", c) +
        p("M33 47Q60 -33 87 47Z", w) +
        e(60, 8, 4, 4, gold),
      p("M16 95L87 61M92 95L34 61") +
        p("M13 19L42 60H113L108 72H36L4 24Z", c) +
        r(52, 53, 43, 11, w),
      r(51, 52, 18, 46, wood) +
        e(60, 37, 40, 33, green) +
        pair((j) => e(31 + j * 58, 50, 19, 19, green)) +
        [31, 56, 83].map((x, j) => e(x, j === 1 ? 27 : 53, 7, 7, c)).join(""),
      r(55, 27, 10, 68, dark) +
        r(42, 90, 36, 7, c) +
        r(40, 20, 40, 35, gold) +
        p("M33 20L60 3L87 20Z", c),
      p("M5 95L25 10H95L115 95") +
        '<g class="swingSeat">' +
        p("M35 10V68M85 10V68") +
        r(29, 65, 62, 12, c) +
        "</g>" +
        r(16, 5, 88, 8, wood),
      e(60, 56, 50, 31, c) +
        e(60, 56, 28, 14, water) +
        line("M20 39L36 47M81 67L96 77", w, 6),
      r(55, 41, 10, 55, wood) +
        r(25, 18, 70, 47, c, 13) +
        p("M32 29L60 47L88 29") +
        e(60, 47, 4, 4, gold),
      repeatArt(4, (j) => e(50 + (j % 2) * 20, 17 + j * 22, 22 + 5 * j, 10, c)),
      p("M15 96V16H41L43 94M15 74H41M15 54H41M15 34H41") +
        p("M30 13Q62 8 70 49Q80 80 115 84V96Q65 92 57 55Q46 22 30 26Z", c),
    ][outdoor.indexOf(n)],
  );
}
const exterior = (state.outside ??= {
  roof: 0,
  paint: 6,
  style: 0,
  glass: 0,
  street: 1,
  gate: 0,
  night: false,
  cold: false,
});
exterior.scale ??= 1;
exterior.model ??= 0;
function weather() {
  modal(
    "<h2>Como está o dia?</h2>" +
      ["Dia ☀️", "Noite 🌙", "Calor 🌞", "Frio ❄️"]
        .map((x, i) =>
          btn(
            x,
            "weatherSet(" + i + ")",
            i < 2 ? +exterior.night === i : +exterior.cold === i - 2,
          ),
        )
        .join("") +
      ["Limpo", "Chuva", "Vento", "Neve"]
        .map((x, i) => btn(x, "forecast(" + i + ")", exterior.effect === i))
        .join("") +
      btn("Céu", "skyOptions()") +
      "<p>As luzes acendem ao anoitecer.</p>" +
      btn("Voltar", "book.close()"),
  );
}
function weatherSet(i) {
  if (i < 2) {
    exterior.night = !!i;
    state.home.forEach((h) => h.stuff.forEach((o) => delete o.manualLight));
  } else {
    exterior.cold = i === 3;
    if (i === 2 && exterior.effect === 3) exterior.effect = 0;
  }
  sfx(i);
  draw();
  weather();
}
function facadeMenu() {
  const rows = [
    ["model", "Casa", ["Casinha", "Sobrado", "Castelo", "Varanda"]],
    ["scale", "Tamanho", ["Pequena", "Média", "Grande"]],
    ["style", "Telhado", ["Triangular", "Chalé", "Terraço", "Duplo"]],
    ["glass", "Janelas", ["Arco", "Quadradas", "Redondas", "Venezianas"]],
    ["gate", "Porta", ["Clássica", "Coração", "Dupla", "Vidro"]],
    [
      "street",
      "Estrada",
      [
        "Sem rua",
        "Asfalto",
        "Pedras",
        "Terra",
        "Ciclovia",
        "Ladrilhos",
        "Faixa de pedestres",
      ],
    ],
  ];
  modal(
    "<h2>Minha fachada</h2>" +
      rows
        .map(
          ([k, title, opts]) =>
            "<div><strong>" +
            title +
            "</strong><br>" +
            opts
              .map((x, i) =>
                btn(x, "facadeSet('" + k + "'," + i + ")", exterior[k] === i),
              )
              .join("") +
            "</div>",
        )
        .join("") +
      ["roof", "paint", "front"]
        .map((k, i) =>
          btn(
            ["Cor do telhado", "Cor da parede", "Cor da porta"][i],
            "outsidePaint('" + k + "')",
          ),
        )
        .join("") +
      btn("Pronto", "book.close()", true),
  );
}
function facadeSet(k, i) {
  exterior[k] = i;
  draw();
  facadeMenu();
}
function outsidePaint(k) {
  modal(
    "<h2>Escolha uma cor</h2>" +
      paint("facadeSet('" + k + "',@)") +
      btn("Voltar", "facadeMenu()"),
  );
}
function facade() {
  const { roof, paint, style, glass, gate, front, night, cold } = exterior;
  const roofPath = [
    "M2 39L60 3L118 39Z",
    "M3 42L24 10H96L117 42Z",
    "M6 20H114V39H6Z",
    "M1 39L32 7L60 35L88 7L119 39Z",
  ][style];
  const door = colors[front ?? 5],
    panes = night ? "#ffd372" : "#9bdef0";
  const extraHome = [
    "",
    r(16, -19, 88, 45, colors[paint]) +
      pair((j) => r(27 + j * 44, -13, 21, 25, panes)) +
      p("M9 -19L60 -46L111 -19Z", colors[roof]),
    pair(
      (j) =>
        r(1 + j * 98, 3, 20, 91, colors[paint]) +
        r(5 + j * 98, 13, 12, 22, panes) +
        p("M" + j * 98 + " 3l11 -26l11 26Z", colors[roof]),
    ),
    pair((j) => r(4 + j * 105, 35, 7, 59, w) + r(2 + j * 87, 80, 29, 14, wood)),
  ][exterior.model ?? 0];
  return svg(
    r(10, 32, 100, 64, colors[paint], 2) +
      r(85, 7, 12, 26, wood) +
      '<g stroke="none">' +
      repeatArt(6, (j) =>
        line("M11 " + (45 + j * 9) + "H109", "#83534428", 1),
      ) +
      "</g>" +
      p(roofPath, colors[roof]) +
      '<g stroke="none">' +
      p(roofPath, "url(#scales)") +
      "</g>" +
      line("M10 41H110", "#45143245", 4) +
      repeatArt(3, (j) =>
        line(
          "M" +
            (style === 0 ? 40 - 10 * j : 32) +
            " " +
            (22 + 6 * j) +
            "h" +
            (style === 0 ? 40 + 20 * j : 55),
          "#ffffff55",
          1.6,
        ),
      ) +
      (style === 0 ? e(60, 24, 8, 8, w) + e(60, 24, 5, 5, panes) : "") +
      line("M7 38H113", cold ? "white" : w, cold ? 6 : 2) +
      pair((j) => {
        let x = 29 + 62 * j;
        return (
          r(x - 11, 48, 22, 24, panes, [9, 1, 12, 2][glass]) +
          line("M" + (x - 8) + " 59l8 -8m0 10l8 -8", "#ffffff99", 1.6) +
          p("M" + x + " 49v22m-11 -11h22") +
          r(x - 13, 73, 26, 4, w) +
          flower(x - 6, 72, 0.42) +
          flower(x + 6, 72, 0.42) +
          (glass === 3
            ? pair((k) => r(x - 15 + k * 27, 49, 4, 22, colors[roof]))
            : "")
        );
      }) +
      r(47, 53, 26, 42, door, gate === 0 ? 8 : 2) +
      [
        "",
        shift(60, 66, 0.46, symbolArt(3)),
        p("M60 53V95"),
        r(51, 56, 18, 17, panes),
      ][gate] +
      r(50, 77, 20, 15, "#61304219", 2) +
      line("M51 90V78h12", "#ffffff80", 0.9) +
      e(67, 79, 2, 2, gold) +
      r(41, 94, 38, 5, w, 1) +
      extraHome,
    exterior.model === 1
      ? "0 -50 120 150"
      : exterior.model === 2
        ? "0 -27 120 127"
        : "0 0 120 100",
  );
}
function applyWeather(sc, i) {
  const { night, cold, street } = exterior;
  sc.classList.toggle("night", night);
  sc.classList.toggle("cold", cold);
  if (i === 6) {
    sc.insertAdjacentHTML(
      "afterbegin",
      '<div class="road road' +
        street +
        '"></div><button aria-label="Entrar na casa" class="facade" style="transform-origin:bottom center;transform:scale(' +
        [0.73, 1, 1.17][exterior.scale ?? 1] +
        ')" onclick="visit()">' +
        facade() +
        "</button>",
    );
  }
  const sky = i === 6 ? sc : $("window");
  const view = room().view || 0;
  if (night)
    sky.style.background =
      (i === 6
        ? ""
        : "linear-gradient(90deg, transparent 48%, ivory 48% 52%,transparent 52%),") +
      nightViews[view];
  sky.insertAdjacentHTML(
    "beforeend",
    '<div class="weatherLayer">' +
      (cold ? "☁️" : view === 0 && night ? "🌙" : "") +
      "" +
      "</div>",
  );
}
