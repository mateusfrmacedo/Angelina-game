const playground = [
  "Pula-pula",
  "Cadeira de sol",
  "Guarda-chuva",
  "Gangorra",
  "Grama",
  "Coqueiro",
  "Mangueira",
  "Cerejeira",
  "Pinheiro do jardim",
  "Arbusto",
  "Piscina coração",
  "Piscina com toboágua",
];
const vehicles = [
  "Carro",
  "Conversível",
  "Picape",
  "Van",
  "Esportivo",
  "Fusca",
  "Jipe",
  "Moto",
  "Scooter",
  "Ônibus escolar",
];
const classroom = [
  "Lousa",
  "Carteira escolar",
  "Mapa-múndi",
  "Quadro numérico",
  "Mural",
  "Estante escolar",
];
const streetLight = [
  "Poste",
  "Pisca-pisca",
  "Árvore",
  "Vela",
  ...sections.Luminárias,
  ...sections.Iluminação,
];
const lightsOn = (o) =>
  streetLight.includes(o.n) ? (o.manualLight ?? exterior.night) : !!o.on;
powers.push("Poste");
sections.Parquinho = playground;
sections.Veículos = vehicles;
sections.SalaDeAula = classroom;
families.splice(1, 0, "Parquinho", "Veículos", "SalaDeAula");
lists[0].push(...playground, ...vehicles, ...classroom);
limit(playground, 6);
limit(vehicles, 4);
limit(classroom, 7);
playground.forEach(
  (n, i) => (normal[n] = [40, 30, 28, 31, 32, 50, 48, 45, 46, 24, 44, 48][i]),
);
vehicles.forEach((n) => (normal[n] = 38));
function playArt(n, c) {
  const green = "#54b755",
    water = "#58c8ed";
  const trunk = r(55, 34, 10, 63, wood);
  const tree = (leaf) =>
    trunk + e(60, 43, 44, 25, leaf) + e(60, 29, 30, 24, leaf);
  return svg(
    [
      pair((j) => r(17 + j * 78, 23, 6, 72, dark)) +
        e(60, 70, 56, 19, c) +
        e(60, 67, 48, 13, dark) +
        r(19, 16, 82, 49, "#ace7ff55", 8) +
        line("M19 22Q60 12 101 22", c, 5),
      p("M14 94L97 52M90 95L26 50") +
        p("M18 14L56 64H113V76H51L8 22Z", c) +
        line("M22 27L47 61", w, 4) +
        r(19, 27, 28, 15, w),
      line("M58 11V79Q64 101 77 85", wood, 6) +
        p("M7 52Q60 -35 113 52Q95 43 79 52Q59 42 42 52Q23 43 7 52", c) +
        p("M42 52Q56 -22 79 52Q60 41 42 52", w),
      p("M39 93L60 51L81 93Z", gold) +
        line("M9 77L111 37", c, 10) +
        e(60, 58, 6, 6, wood) +
        line("M29 69L20 49M94 44L86 23", dark, 4),
      e(60, 77, 58, 20, green) +
        repeatArt(13, (j) =>
          p(
            "M" +
              (10 + 8 * j) +
              " " +
              (80 + (j % 3) * 5) +
              "l-4 -" +
              (10 + (j % 4) * 4) +
              "l10 13Z",
            j % 2 ? "#9bdd63" : green,
          ),
        ) +
        flower(40, 68, 0.62) +
        flower(79, 79, 0.6),
      trunk +
        repeatArt(7, (j) =>
          shift(
            60,
            34,
            1,
            p("M0 0Q-20 -19 -6 -39Q6 -32 0 0", green),
            j * 38 - 105,
          ),
        ) +
        e(59, 39, 6, 6, wood),
      tree(green) +
        repeatArt(6, (j) => e(27 + j * 13, 35 + (j % 3) * 10, 5, 8, "#ffaf3d")),
      tree("#ffabcf") +
        repeatArt(8, (j) => flower(26 + j * 9, 30 + (j % 3) * 11, 0.6)),
      trunk +
        repeatArt(3, (j) => p("M60 " + (3 + j * 18) + "l-32 37h64Z", green)),
      e(60, 70, 53, 23, green) +
        e(60, 55, 31, 22, green) +
        flower(28, 65, 0.82) +
        flower(65, 57, 1),
      p("M60 96C-60 31 47 8 60 41C79 6 178 40 60 96", c) +
        p("M60 87C-34 36 43 19 60 51C77 20 153 38 60 87", water),
      e(60, 76, 57, 21, c) +
        e(60, 73, 51, 15, water) +
        p("M13 73V14H34V68M14 50H34M14 36H34") +
        p("M21 10Q67 8 62 39Q67 66 95 62V74Q51 76 49 40Q49 23 21 23Z", gold),
    ][playground.indexOf(n)],
  );
}
function garageArt(n, c, d) {
  if (n === "Carro") return art(n, c, d);
  const j = vehicles.indexOf(n),
    glass = "#abecff",
    wheel = (x) =>
      e(x, 79, 16, 16, dark) + e(x, 79, 9, 9, w) + e(x, 79, 4, 4, c);
  let body = [
    "",
    p("M7 43L65 50L74 26H80L86 50L112 59L116 81H5Z", c) +
      r(19, 34, 12, 17, dark),
    p("M4 44H52V17H82L96 46L116 56V81H4Z", c) + p("M59 23H78L89 44H59Z", glass),
    r(5, 15, 110, 68, c, 17) +
      repeatArt(3, (i) => r(12 + i * 33, 24, 29, 23, glass)),
    p("M5 79L11 47L36 46L58 28H76L97 52L116 62V79Z", c) +
      p("M45 47L61 34H73L88 49Z", glass) +
      r(3, 39, 29, 6, dark),
    p("M7 78Q-2 48 24 43Q40 -14 86 28L98 50Q120 50 115 78Z", c) +
      p("M32 45Q57 0 90 45Z", glass) +
      line("M61 22V47", dark, 2),
    r(12, 17, 75, 61, dark) +
      r(4, 46, 112, 35, c) +
      pair((i) => r(19 + i * 32, 23, 28, 20, glass)) +
      r(89, 51, 20, 17, gold),
    p("M28 75L43 42L75 37L82 54L65 79Z", c) +
      line("M91 77L76 24H64", dark, 6) +
      r(16, 40, 41, 9, dark) +
      e(85, 28, 10, 9, gold),
    p("M11 62Q28 33 50 46L56 70H75L82 36H95L90 78H34Z", c) +
      line("M90 47V19H74", dark, 5) +
      e(94, 25, 9, 8, gold) +
      r(20, 37, 38, 11, dark),
    r(3, 19, 114, 64, c) +
      repeatArt(4, (i) => r(9 + i * 26, 26, 23, 20, glass)) +
      line("M7 59H112", dark, 6),
  ][j];
  return svg(
    body +
      wheel(27) +
      wheel(94) +
      shift(61, 61, 0.53, symbolArt([10, 3, 4][d || 0])),
  );
}
function schoolArt(n, c) {
  const board = r(7, 10, 106, 77, wood) + r(13, 16, 94, 65, "#28655a");
  return svg(
    [
      board +
        line("M26 61L36 32L46 61M30 50H42M56 35V61H74M81 34V61", w, 4) +
        r(66, 73, 18, 5, w),
      pair((j) => r(20 + j * 72, 46, 8, 50, wood)) +
        r(12, 40, 96, 17, c) +
        r(39, 30, 41, 10, w) +
        r(41, 20, 39, 10, "#fb8092"),
      r(10, 10, 100, 73, c) +
        e(60, 46, 43, 29, "#9ee7ff") +
        p(
          "M28 30L55 26L45 43L59 54L44 68L34 44Z M67 25L95 39L82 52L77 64L70 48Z",
          "#59b66b",
        ),
      board +
        '<text x="60" y="54" text-anchor="middle" font-size="25" fill="white" stroke="none">2 + 3 = 5</text>',
      r(10, 12, 100, 73, c) +
        repeatArt(3, (j) =>
          shift(
            29 + j * 31,
            47,
            0.9,
            r(-14, -17, 28, 36, w) + flower(0, 0, 0.8),
            j % 2 ? 8 : -6,
          ),
        ),
      catalogDrawing("Biblioteca", c).replace(/^<svg[^>]*>|<\/svg>$/g, ""),
    ][classroom.indexOf(n)],
  );
}
function lesson() {
  let i = state.lesson || 0,
    a = 2 + (i % 6),
    b = 1 + ((i * 3) % 7);
  modal(
    "<h2>Escola da Angelina</h2><p>Na mochila tenho " +
      a +
      " lápis. Ganhei mais " +
      b +
      ". Quantos tenho agora?</p>" +
      shuffle([a + b, a + b + 1, a + b - 2])
        .map((x) => btn(x, "answerLesson(" + x + "," + (a + b) + ")"))
        .join("") +
      '<p id="schoolNote">A primeira resposta certa do dia vale 10 pontos.</p>' +
      btn("Voltar", "book.close()"),
  );
}
function answerLesson(x, right) {
  if (x !== right) {
    $("schoolNote").textContent = "Tente contar mais uma vez.";
    pop(200);
    return;
  }
  const won = state.schoolDay !== today();
  if (won) {
    state.schoolDay = today();
    state.points += 10;
  }
  state.lesson = (state.lesson || 0) + 1;
  draw();
  pop(910);
  modal(
    "<h2>Você acertou! " +
      (won ? "+10 pontos" : "") +
      "</h2>" +
      btn("Outra conta", "lesson()", true) +
      btn("Voltar", "book.close()"),
  );
}
const skyObjects = [
  "Nuvens",
  "Avião",
  "Helicóptero",
  "Foguete",
  "Pássaros",
  "Balão",
  "Papai Noel",
];
exterior.actors ??= [true, true, false, false, true, true, false];
exterior.effect ??= 0;
function skyOptions() {
  modal(
    "<h2>Meu céu</h2>" +
      skyObjects
        .map((x, i) => btn(x, "toggleSky(" + i + ")", exterior.actors[i]))
        .join("") +
      "<p>Escolha quem passa pelo jardim.</p>" +
      btn("Pronto", "book.close()", true),
  );
}
function toggleSky(i) {
  exterior.actors[i] = !exterior.actors[i];
  draw();
  skyOptions();
  sfx(i % 4);
}
function forecast(i) {
  exterior.effect = i;
  if (i === 3) exterior.cold = true;
  draw();
  weather();
  sfx(i);
}
function skyArt(i) {
  const snow = "#fff9ed",
    red = "#ef424b",
    sky = "#98dcf8";
  const drawings = [
    e(34, 53, 28, 18, snow) +
      e(65, 43, 28, 25, snow) +
      e(89, 57, 26, 14, snow) +
      r(29, 48, 64, 23, snow),
    p("M5 23L19 23L35 46H93Q127 60 99 68H22Z", snow) +
      p("M40 54L24 86H46L75 54Z", red) +
      repeatArt(4, (j) => e(41 + j * 13, 50, 4, 4, sky)),
    line("M12 16H108M62 16V33M47 87H105M60 74V87M88 69V87", dark, 4) +
      p("M4 27L18 43L58 49V62L6 46Z", gold) +
      e(76, 53, 38, 23, gold) +
      r(76, 33, 29, 22, sky),
    shift(
      60,
      48,
      0.94,
      shift(
        -60,
        -50,
        1,
        p("M60 4Q26 36 42 77H78Q88 31 60 4", snow) +
          e(60, 45, 12, 12, sky) +
          p("M35 78H85L74 62H46Z", red) +
          p("M48 80L60 98L72 80Z", gold),
      ),
      68,
    ),
    repeatArt(3, (j) =>
      shift(
        18 + j * 39,
        35 + (j % 2) * 23,
        1,
        line("M-12 -5Q-4 -7 0 4Q5 -5 14 -6", dark, 3),
      ),
    ),
    e(60, 37, 35, 34, red) +
      e(60, 37, 18, 34, gold) +
      p("M42 65L52 83H68L78 65") +
      r(46, 78, 28, 19, wood),
    p("M8 55H91L113 38L100 79H27Z", red) +
      line("M23 88H102L113 78", gold, 5) +
      e(57, 35, 19, 19, snow) +
      e(57, 30, 13, 11, "#ffbc99") +
      p("M35 24L49 3L81 23Z", red) +
      e(47, 6, 6, 6, snow) +
      e(53, 30, 1, 1, dark) +
      e(62, 30, 1, 1, dark) +
      r(21, 35, 17, 18, "#56a65d"),
  ];
  return svg(drawings[i]);
}
function skyMotion(i) {
  const target = i === 6 ? $("scene") : $("window");
  const { effect, actors, night, cold } = exterior;
  target.insertAdjacentHTML(
    "beforeend",
    '<div class="skyLife ' +
      (effect === 2 ? "breeze" : "") +
      '">' +
      (night
        ? repeatArt(
            24,
            (j) =>
              '<b style="left:' +
              ((j * 41) % 99) +
              "%;top:" +
              ((j * 23) % 39) +
              "%;animation-delay:-" +
              j * 0.37 +
              's">✦</b>',
          )
        : "") +
      (i === 6
        ? actors
            .map((v, j) =>
              v
                ? '<div class="flying a' +
                  j +
                  '" style="top:' +
                  [1, 12, 4, 18, 22, 1, 8][j] +
                  "%;animation-duration:" +
                  [33, 19, 23, 12, 24, 40, 26][j] +
                  "s;animation-delay:-" +
                  [12, 4, 16, 7, 10, 28, 20][j] +
                  's">' +
                  skyArt(j) +
                  "</div>"
                : "",
            )
            .join("")
        : "") +
      "</div>",
  );
  if (effect)
    target.insertAdjacentHTML(
      "beforeend",
      '<div class="rainfall">' +
        repeatArt(
          effect === 2 ? 8 : 38,
          (j) =>
            '<i style="left:' +
            ((j * 47) % 100) +
            "%;animation-delay:-" +
            j * 0.37 +
            "s;animation-duration:" +
            (effect === 1 ? 0.76 : effect === 2 ? 2.8 : 4 + (j % 3)) +
            "s;" +
            (effect === 2
              ? "animation-name:gust;top:" + ((j * 17) % 90) + "%"
              : "") +
            '">' +
            ["", "╱", "🍃", "❄"][effect] +
            "</i>",
        ) +
        "</div>",
    );
}
function sfx(i) {
  if (muted) return;
  pop([650, 260, 440, 920][i] || 510);
  if (!audio) return;
  const t = audio.currentTime,
    o = audio.createOscillator(),
    v = audio.createGain();
  o.type = ["sine", "triangle", "sine", "triangle"][i % 4];
  o.frequency.setValueAtTime([900, 150, 600, 1300][i % 4], t + 0.09);
  o.frequency.exponentialRampToValueAtTime([440, 88, 240, 740][i % 4], t + 0.4);
  v.gain.setValueAtTime(0.045, t + 0.09);
  v.gain.exponentialRampToValueAtTime(0.001, t + 0.43);
  o.connect(v).connect(audio.destination);
  o.start(t + 0.09);
  o.stop(t + 0.44);
}
function outsideAction(o) {
  if (vehicles.includes(o.n)) return btn("Buzina", "sfx(1)");
  if (playground.includes(o.n) || outdoor.includes(o.n))
    return btn("Brincar", "bounce()");
  return "";
}
function bounce() {
  const o = room().stuff[sel],
    doll = document.querySelector("[data-hero]"),
    el = document.querySelector(".chosen");
  if (!el || !doll) return;
  const a = el.getBoundingClientRect(),
    b = doll.getBoundingClientRect();
  const x = a.x + a.width / 2 - b.x - b.width / 2,
    y = a.bottom - b.bottom - a.height * 0.18;
  const jump = o.n === "Pula-pula" ? a.height * 0.48 : 25;
  doll.style.zIndex = 9;
  const an = doll.animate(
    [
      { translate: "0 0" },
      { translate: x + "px " + y + "px" },
      { translate: x + "px " + (y - jump) + "px" },
      { translate: x + "px " + y + "px" },
      { translate: "0 0" },
    ],
    { duration: 1450, easing: "ease-in-out" },
  );
  an.onfinish = () => (doll.style.zIndex = 3);
  sfx(o.n.startsWith("Piscina") ? 2 : 3);
}
