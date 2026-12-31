// Each location has three connected areas. Coordinates are percentages of one screen.
const places = [
  [
    "Orindiúva",
    "🏡",
    ["Praça das flores", "Feirinha", "Parquinho"],
    [2, 5, 3],
    [
      "Fonte",
      "Girassol",
      "Banco",
      "Guarda-sol",
      "Mesa",
      "Laranja",
      "Escorregador",
      "Balanço de jardim",
      "Pula-pula",
    ],
    [...collections.Jardim, ...treats, ...playground, ...outdoor],
  ],
  [
    "São José do Rio Preto",
    "🏙️",
    ["Parque da represa", "Avenida", "Café da cidade"],
    [4, 0, 5],
    [
      "Coqueiro",
      "Banco",
      "Cerejeira",
      "Poste",
      "Fusca",
      "Scooter",
      "Redonda",
      "Cadeira",
      "Cafeteira",
    ],
    [
      ...vehicles,
      ...collections.Lanches,
      ...sections.Cadeiras,
      ...collections.Jardim,
      "Poste",
      "Guarda-sol",
    ],
  ],
  [
    "Rancho",
    "🐴",
    ["Celeiro", "Pomar", "Beira do rio"],
    [5, 2, 4],
    [
      "Cerca",
      "Galinha",
      "Ovelha",
      "Árvore de maçãs",
      "Mangueira",
      "Regador",
      "Espreguiçadeira",
      "Guarda-sol",
      "Boia",
    ],
    [...outdoor, ...playground, ...pets, ...collections.Jardim, ...treats],
  ],
  [
    "Shopping",
    "🛍️",
    ["Boutique", "Loja de brinquedos", "Praça de alimentação"],
    [1, 0, 2],
    [
      "Penteadeira",
      "Arara de roupas",
      "Sacolas",
      "Urso",
      "Robô",
      "Trem",
      "Ilha",
      "Cadeira coração",
      "Carrinho de sorvete",
    ],
    [
      ...collections.Brinquedos,
      ...lists[2],
      ...collections.Lanches,
      ...sections.Mesas,
      ...sections.Assentos,
      "Arara de roupas",
      "Sacolas",
      "Carrinho de sorvete",
    ],
  ],
  [
    "Salão de beleza",
    "💇",
    ["Recepção", "Espaço dos penteados", "Spa"],
    [0, 1, 2],
    [
      "Sofá",
      "Centro",
      "Flores",
      "Cadeira de salão",
      "Penteadeira",
      "Secador",
      "Pia de banho",
      "Toalhas",
      "Banheira",
    ],
    [
      ...collections.Banho,
      ...sections.Assentos,
      ...sections.Luminárias,
      "Secador",
      "Cadeira de salão",
      "Espelho",
      "Penteadeira",
      "Cadeira coração",
      "Flores",
    ],
  ],
  [
    "Escola",
    "🎒",
    ["Sala de aula", "Biblioteca", "Recreio"],
    [2, 3, 4],
    [
      "Carteira escolar",
      "Cadeira escolar",
      "Mochila",
      "Estante escolar",
      "Pufe",
      "Globo",
      "Escorregador",
      "Bola",
      "Gangorra",
    ],
    [
      ...classroom,
      ...collections.Escola,
      ...collections.Brinquedos,
      "Cadeira escolar",
      "Biblioteca",
      "Pufe",
      "Balanço de jardim",
      "Pula-pula",
    ],
  ],
];
function globeMenu() {
  const globe = `<svg viewBox="0 0 400 400" aria-hidden="true">
 <defs>
 <radialGradient id="ocean" cx=".32" cy=".22" r=".81"><stop stop-color="#b6faff"/><stop offset=".55" stop-color="#36bdde"/><stop offset=".84" stop-color="#287cc6"/><stop offset="1" stop-color="#253388"/></radialGradient>
 <clipPath id="earth"><circle cx="200" cy="200" r="196"/></clipPath>
 </defs>
 <circle cx="200" cy="200" r="196" fill="url(#ocean)"/>
 <g clip-path="url(#earth)">
 <image width="400" height="400" href="${asset("materiais/continents.svg")}"/>
 <ellipse cx="148" cy="58" rx="107" ry="29" transform="rotate(-17 148 58)" fill="white" opacity=".22"/>
 </g></svg>`;
  modal(
    '<div class="planet"><h2>Meu mundo</h2><div class="earth">' +
      globe +
      places
        .map(
          ([name, icon], i) =>
            '<button style="left:' +
            [29, 53, 20, 78, 66, 44][i] +
            "%;top:" +
            [33, 51, 69, 30, 76, 14][i] +
            '%" onclick="travelTo(' +
            i +
            ')">' +
            icon +
            " " +
            name +
            "</button>",
        )
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      "</div>",
  );
  book.className = "globeDialog";
}
let picked = -1;
function travelTo(i) {
  book.close();
  picked = sel = -1;
  pop();
  state.destination = i;
  state.tours ??= {};
  const [, , , paint, items] = places[i];
  state.tours[i] ??= {
    paint: [...paint],
    page: 0,
    objects: items.map((n, j) =>
      item(
        n,
        Math.floor(j / 3) * 100 + [17, 65, 83][j % 3],
        [80, 76, 92][j % 3],
        [39, 35, 27][j % 3],
        (i + j) % 6,
      ),
    ),
  };
  draw();
}
function backHome() {
  state.destination = null;
  picked = -1;
  tab = 0;
  state.playing = false;
  draw();
}
function tour() {
  return state.tours[state.destination];
}
function tourArt(o) {
  const c = colors[o.c];
  if (pets.includes(o.n)) return pet(o.n, c);
  const pole = (x) => r(x, 16, 5, 77, "#e0dbe7");
  switch (o.n) {
    case "Arara de roupas":
      return svg(
        pole(12) +
          pole(103) +
          r(9, 12, 102, 6, gold) +
          pair((j) => r(4 + j * 89, 91, 23, 6, dark)) +
          repeatArt(3, (j) =>
            shift(
              28 + j * 26,
              16,
              0.84,
              line("M0 0q9 0 0 12", dark, 2) +
                p(
                  "M-7 12L-21 19L-15 30L-9 27L-15 71Q0 76 16 71L10 27L16 30L22 19L7 12Q0 25 -7 12Z",
                  [c, "#ff8ba0", "#79dfda"][j],
                ) +
                flower(0, 42, 0.7),
            ),
          ),
      );
    case "Sacolas":
      return svg(
        pair((j) =>
          shift(
            8 + 40 * j,
            10 + 17 * j,
            0.85,
            line("M16 40V20a15 15 0 0 1 30 0V40", dark, 4) +
              r(0, 30, 63, 52, j ? c : "#ffd482") +
              flower(32, 55, 1.25),
          ),
        ),
      );
    case "Carrinho de sorvete":
      return svg(
        pole(17) +
          pole(93) +
          r(10, 52, 99, 31, c) +
          pair(
            (j) =>
              e(29 + 62 * j, 87, 11, 11, dark) + e(29 + 62 * j, 87, 6, 6, w),
          ) +
          repeatArt(7, (j) => r(4 + j * 16, 11, 16, 21, j % 2 ? w : c)) +
          repeatArt(5, (j) => e(24 + 18 * j, 45, 9, 9, colors[j])) +
          flower(60, 68, 1),
      );
    case "Cadeira de salão":
      return svg(
        r(55, 58, 10, 35, "#b6c5da") +
          e(60, 92, 30, 6, dark) +
          r(25, 5, 70, 62, c, 16) +
          r(17, 52, 86, 18, c) +
          pair((j) => r(13 + j * 79, 37, 14, 30, gold)) +
          flower(60, 30, 1.4),
      );
    case "Secador":
      return svg(
        r(45, 43, 18, 47, c) +
          p("M55 90Q105 102 99 74") +
          p("M72 26L106 19V49L72 43Z", dark) +
          r(15, 11, 68, 48, c, 19) +
          e(35, 35, 16, 19, dark) +
          repeatArt(4, (j) => line("M26 " + (26 + j * 6) + "h18", w, 2)) +
          e(54, 68, 4, 4, gold),
      );
    default:
      return o.n === "Fonte" ? renderPiece(o) : furniture(o.n, c, o.d);
  }
}
function tourBackdrop(i, j, color) {
  const outdoor = i < 3 || (i === 5 && j === 2);
  const title = places[i][2][j];
  const glass = "#a9e5f6";
  const pane = (x, y) =>
    r(x - 5, y - 5, 80, 94, w, 8) +
    r(x, y, 70, 84, glass) +
    line("M" + (x + 35) + " " + y + "v84m-35 -42h70", w, 5) +
    line("M" + (x + 10) + " " + (y + 29) + "l17 -17", w, 4);
  const tree = (x, y, k) =>
    shift(
      x,
      y,
      k,
      r(-10, -93, 20, 96, wood) +
        line("M0 -36L-39 -103M0 -58L31 -97", wood, 12) +
        e(-26, -102, 43, 52, "#45985f") +
        e(30, -91, 42, 48, "#68b64f") +
        e(0, -140, 48, 54, "#88ca57") +
        '<g stroke="none">' +
        repeatArt(42, (k) =>
          e(
            ((k * 37) % 91) - 45,
            -94 - ((k * 17) % 61),
            4 + (k % 6),
            3 + (k % 3),
            k % 2 ? "#d0f59b55" : "#246b4638",
          ),
        ) +
        "</g>" +
        repeatArt(6, (k) => flower(k * 14 - 37, -105 - 38 * (k % 2), 0.6)),
    );
  const sky = outdoor
    ? r(0, 0, 900, 380, exterior.night ? "#343164" : "#92dafa", 0) +
      repeatArt(3, (k) =>
        shift(
          108 + k * 290,
          46 + (k % 2) * 25,
          1,
          e(0, 0, 63, 13, w) + e(-8, -10, 32, 21, w),
        ),
      ) +
      p("M0 188Q118 108 260 176T560 155T900 188V380H0Z", "#8ec569") +
      tree(90, 304, 1.12) +
      tree(828, 305, 1.36)
    : r(0, 0, 900, 345, color, 0) +
      repeatArt(15, (k) => r(k * 60, 0, 60, 344, "#fff2", 0)) +
      r(0, 16, 900, 14, w, 2) +
      r(0, 311, 900, 28, wood, 1);
  const shop = (x, y, k) =>
    shift(
      x,
      y,
      k,
      r(0, 0, 300, 190, color) +
        r(114, 66, 72, 124, wood) +
        r(122, 76, 56, 110, glass) +
        e(170, 140, 5, 5, gold) +
        pane(19, 72) +
        pane(210, 72) +
        repeatArt(10, (k) => r(k * 30, 4, 30, 40, k % 2 ? w : color, 12)) +
        r(-7, -6, 314, 14, wood),
    );
  let art = sky;
  if (i === 0) {
    art += [
      r(0, 218, 900, 15, w) +
        repeatArt(14, (k) => r(k * 70, 203, 15, 85, w)) +
        tree(334, 296, 1.26) +
        tree(615, 284, 0.99),
      shop(220, 95, 1.22) + shop(598, 149, 0.92),
      tree(200, 290, 1.1) + tree(702, 300, 1.22) + r(0, 266, 900, 12, w),
    ][j];
  } else if (i === 1) {
    art += repeatArt(10, (k) => {
      const y = 55 + ((k * 57) % 101);
      return (
        r(k * 91, y, 88, 243, [color, "#a693c1", "#78a1c4"][k % 3]) +
        repeatArt(12, (t) =>
          r(
            k * 91 + 10 + (t % 3) * 25,
            y + 14 + Math.floor(t / 3) * 35,
            17,
            24,
            exterior.night ? gold : glass,
            2,
          ),
        )
      );
    });
    art +=
      j === 0
        ? r(0, 222, 900, 117, "#5bc6dc") +
          repeatArt(28, (k) =>
            line(
              "M" + ((k * 127) % 870) + " " + (234 + ((k * 33) % 92)) + "h28",
              w,
              2,
            ),
          )
        : j === 1
          ? tree(105, 297, 1.1) + tree(700, 310, 0.95)
          : shop(205, 87, 1.3) + shop(600, 112, 1.15);
  } else if (i === 2) {
    art += [
      r(229, 138, 320, 175, color) +
        p("M196 144L390 37L585 144Z", "#c44943") +
        r(310, 174, 160, 140, wood) +
        line("M316 178L465 306M465 178L316 306M390 177V309", w, 9) +
        e(390, 109, 25, 25, w),
      repeatArt(
        5,
        (k) =>
          tree(132 + k * 158, 292, 0.78 + 0.13 * (k % 2)) +
          repeatArt(4, (t) =>
            e(104 + k * 158 + t * 20, 195 + (t % 2) * 29, 9, 9, "#fb6152"),
          ),
      ),
      r(0, 174, 900, 152, "#63cadd") +
        repeatArt(35, (k) =>
          line(
            "M" + ((k * 127) % 850) + " " + (183 + ((k * 37) % 122)) + "h44",
            w,
            3,
          ),
        ) +
        p("M300 202H437L403 223H322Z", wood) +
        p("M365 201V105L429 197Z", color),
    ][j];
  } else if (i === 3) {
    art += repeatArt(3, (k) =>
      shift(
        35 + k * 285,
        65,
        1,
        r(0, 0, 258, 246, w) +
          r(9, 12, 240, 222, glass) +
          line("M24 106L110 20M42 122L96 68", "#ffffff94", 12) +
          repeatArt(6, (t) => r(t * 43, 0, 43, 46, t % 2 ? w : color, 13)) +
          shift(
            68,
            78,
            1.15,
            tourArt({
              n: [
                ["Sacolas", "Arara de roupas", "Sacolas"],
                ["Robô", "Urso", "Pipa"],
                ["Bolo", "Sorvete", "Pizza"],
              ][j][k],
              c: k + 1,
            }).replace("<svg ", '<svg width="120" height="100" '),
          ),
      ),
    );
  } else if (i === 4) {
    art +=
      repeatArt(3, (k) =>
        shift(
          73 + k * 278,
          63,
          1,
          r(0, 0, 190, 221, gold, 68) +
            r(9, 9, 172, 201, glass, 62) +
            line("M25 118L115 28M50 132L145 37", "#ffffff8c", 12) +
            pair((n) =>
              repeatArt(6, (t) => e(6 + 178 * n, 51 + 24 * t, 6, 6, w)),
            ) +
            r(-16, 213, 222, 15, wood),
        ),
      ) +
      repeatArt(
        8,
        (k) =>
          r(384 + k * 18, 244, 14, 31, colors[k % 6]) +
          r(386 + k * 18, 236, 10, 9, gold),
      );
  } else {
    art += [
      r(168, 62, 550, 192, wood) +
        r(179, 73, 528, 169, "#285654") +
        '<text x="450" y="175" font-size="46" fill="white" text-anchor="middle" stroke="none">A B C　✩　1 2 3</text>',
      repeatArt(3, (k) =>
        shift(
          65 + k * 279,
          58,
          1,
          r(0, 0, 233, 256, wood) +
            repeatArt(4, (t) =>
              repeatArt(11, (m) =>
                r(
                  9 + m * 20,
                  12 + t * 62 + (m % 3) * 4,
                  18,
                  46 - (m % 3) * 4,
                  colors[(t + m + k) % 6],
                  2,
                ),
              ),
            ),
        ),
      ),
      tree(608, 283, 1) + tree(271, 291, 0.84),
    ][j];
  }
  return (
    '<div class="vista ' +
    (outdoor ? "openAir" : "") +
    ((i === 1 && j !== 0) || (i === 0 && j === 1) ? " promenade" : "") +
    '" style="--accent:' +
    color +
    '"><svg viewBox="0 0 900 340" preserveAspectRatio="none" stroke="#633b5299" stroke-width="2">' +
    finishArt(art) +
    '</svg><div class="paving"></div><strong>' +
    title +
    "</strong></div>"
  );
}
function drawTour() {
  const i = state.destination,
    t = tour(),
    [name, icon, areas] = places[i];
  save();
  const selected = t.objects[picked];
  app.innerHTML =
    '<main class="tour"><header>' +
    btn("🌎 Mundo", "globeMenu()", true) +
    btn("⌂ Casa", "backHome()") +
    "<strong>" +
    icon +
    " " +
    name +
    "</strong>" +
    btn(
      ["Meu look", "Meu look", "Meu look", "Provador", "Penteados", "Estudar"][
        i
      ],
      i === 5 ? "lesson()" : "fitting(" + (i === 4 ? 6 : 0) + ")",
    ) +
    btn("👋 Tchau", "sayBye()") +
    btn("⛶", "full()") +
    '</header><section class="walk"><div id="panorama"><div id="track">' +
    areas.map((_, j) => tourBackdrop(i, j, colors[t.paint[j]])).join("") +
    t.objects
      .map(
        (o, k) =>
          '<button class="prop ' +
          (picked === k ? "held" : "") +
          '" data-k="' +
          k +
          '" aria-label="' +
          o.n +
          '" style="left:' +
          o.x / 3 +
          "%;top:" +
          o.y +
          "%;height:" +
          o.h +
          '%">' +
          tourArt(o) +
          "</button>",
      )
      .join("") +
    '</div></div><div class="traveller">' +
    styled(state, undefined, "visitor") +
    '</div><button class="prev" aria-label="Anterior" onclick="panTo(-1)">‹</button><button class="next" aria-label="Próxima" onclick="panTo(1)">›</button></section><div class="tourBar">' +
    (selected
      ? "<strong>" +
        selected.n +
        "</strong>" +
        btn("Cor", "tourPaint(true)") +
        btn("−", "resizeProp(-5)") +
        btn("+", "resizeProp(5)") +
        btn("Guardar", "tour().objects.splice(picked,1);pickProp(-1)") +
        btn("Pronto", "pickProp(-1)", true) +
        "<small>Arraste para mover</small>"
      : btn("＋ Objetos", "tourCatalog()", true) +
        btn("🎨 Cenário", "tourPaint(false)") +
        '<span id="pageHint"></span>') +
    "</div></main>";
  const box = $("panorama");
  function pageChanged() {
    if (!box.isConnected) return;
    const page = Math.max(
      0,
      Math.min(2, Math.round(box.scrollLeft / box.clientWidth)),
    );
    if (!Number.isFinite(page)) return;
    t.position = Math.max(0, Math.min(2, box.scrollLeft / box.clientWidth));
    if (t.page !== page) {
      t.page = page;
      save();
    }
    if ($("pageHint"))
      $("pageHint").textContent =
        "Toque no chão ou arraste · " + (page + 1) + "/3";
    document.querySelector(".prev").disabled = box.scrollLeft <= 1;
    document.querySelector(".next").disabled =
      box.scrollLeft >= box.clientWidth * 2 - 1;
  }
  box.scrollLeft = (t.position ?? t.page) * box.clientWidth;
  box.onscroll = pageChanged;
  travellerMotion(box, t);
  pageChanged();
  box.onscrollend = () => {
    if (!box.isConnected) return;
    save();
    if (box.isConnected && selected && Math.floor(selected.x / 100) !== t.page)
      pickProp(-1);
  };
  for (const el of box.querySelectorAll(".prop")) {
    const k = Number(el.dataset.k);
    if (k !== picked) {
      el.onclick = () => pickProp(k);
      continue;
    }
    const o = t.objects[k];
    el.onpointerdown = (event) => {
      const x = o.x,
        y = o.y;
      el.setPointerCapture(event.pointerId);
      el.onpointermove = (a) => {
        if (a.pointerId !== event.pointerId) return;
        o.x = Math.max(
          6,
          Math.min(
            294,
            x + (100 * (a.clientX - event.clientX)) / box.clientWidth,
          ),
        );
        o.y = Math.max(
          o.h + 2,
          Math.min(
            99,
            y + (100 * (a.clientY - event.clientY)) / box.clientHeight,
          ),
        );
        el.style.left = o.x / 3 + "%";
        el.style.top = o.y + "%";
      };
      el.onlostpointercapture = () => {
        el.onpointermove = null;
        save();
      };
    };
  }
}
function panTo(step) {
  const box = $("panorama");
  box.scrollTo({
    left: (tour().page + step) * box.clientWidth,
    behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
      ? "instant"
      : "smooth",
  });
}
function pickProp(k) {
  picked = k;
  pop();
  draw();
}
function resizeProp(d) {
  const o = tour().objects[picked];
  o.h = Math.min(60, Math.max(12, o.h + d));
  o.y = Math.max(o.y, o.h + 2);
  draw();
}
function tourPaint(object) {
  modal(
    "<h2>" +
      (object
        ? "Cor do objeto"
        : "Cor de " + places[state.destination][2][tour().page]) +
      "</h2>" +
      paint(
        (object ? "tour().objects[picked].c" : "tour().paint[tour().page]") +
          "=@;book.close();draw()",
      ) +
      btn("Voltar", "book.close()"),
  );
}
function tourChoices() {
  const data = places[state.destination];
  return [...new Set([...data[4], ...data[5], "Planta", "Flores", "Banco"])];
}
function tourCatalog() {
  modal(
    '<div class="shop"><h2>Decorar ' +
      places[state.destination][0] +
      "</h2>" +
      btn("Voltar", "book.close()") +
      '<div class="samples">' +
      tourChoices()
        .map((n, k) =>
          btn(
            "<span>" + tourArt({ n, c: k % 6, d: 0 }) + "</span>" + n,
            "addProp(" + k + ")",
          ),
        )
        .join("") +
      "</div></div>",
  );
  book.scrollTop = 0;
}
function addProp(k) {
  const t = tour();
  t.objects.push(
    item(tourChoices()[k], (t.position ?? t.page) * 100 + 32, 84, 29, k % 6),
  );
  book.close();
  pickProp(t.objects.length - 1);
}
function fitting(category) {
  const hair = category === 6;
  const scroll =
    book.querySelector('.fitting[data-tab="' + category + '"] .fitList')
      ?.scrollTop || 0;
  modal(
    '<section class="fitting" data-tab="' +
      category +
      '"><div class="fitSide"><h2>' +
      (hair ? "Salão de beleza" : "Provador") +
      '</h2><div class="fitPreview">' +
      styled(state, hair ? "-32 -30 164 152" : undefined, "fit") +
      "</div>" +
      btn("Pronto", "book.close()", true) +
      '</div><div class="fitList">' +
      btn("Roupas", "fitting(0)", category === 0) +
      btn("Calças", "fitting(1)", category === 1) +
      btn("Cabelo", "fitting(6)", hair) +
      (!hair ? btn("Textura", "textileMenu(" + category + ",true)") : "") +
      '<div class="fitChoices">' +
      styles[category]
        .map((name, k) =>
          btn(
            name,
            "fitOption(" + category + "," + k + ")",
            state.look[category] === k,
          ),
        )
        .join("") +
      "</div>" +
      '<div class="fitPaint">' +
      (hair
        ? dyes
            .map(
              (d, k) =>
                '<button aria-label="' +
                dyeNames[k] +
                '" onclick="fitColor(6,' +
                k +
                ')"><div style="width:32px;height:32px;border-radius:50%;background:' +
                (d || "#845132") +
                '"></div></button>',
            )
            .join("")
        : paint("fitColor(" + category + ",@)")) +
      "</div></div></section>",
  );
  book.querySelector(".fitList").scrollTop = scroll;
}
function fitOption(category, k) {
  if (category === 1 && isDress(state.look[0])) state.look[0] = 1;
  if (category === 0 && k >= 10) {
    state.print = 3;
    state.textiles[0] = null;
  }
  state.look[category] = k;
  state.ink[category] = null;
  pop();
  draw();
  fitting(category);
}
function fitColor(category, k) {
  if (category === 1 && isDress(state.look[0])) state.look[0] = 1;
  if (category === 6) state.look[9] = k;
  else state.ink[category] = colors[k];
  draw();
  fitting(category);
}
function travellerMotion(box, t) {
  const hero = document.querySelector(".traveller");
  const pos = (t.hero ??= { x: 46, y: 97 });
  function move(x, y, walking = false) {
    pos.x = Math.min(92, Math.max(8, x));
    pos.y = Math.min(99, Math.max(62, y));
    hero.classList.toggle("walking", walking);
    hero.style.left = pos.x + "%";
    hero.style.bottom = 100 - pos.y + "%";
  }
  move(pos.x, pos.y);
  hero.onpointerdown = (event) => {
    if (!event.isPrimary) return;
    const x = pos.x,
      y = pos.y;
    let edge = 0,
      frame = 0;
    function glide() {
      if (!box.isConnected || !edge) return;
      box.scrollLeft += edge * box.clientWidth * 0.006;
      frame = requestAnimationFrame(glide);
    }
    hero.setPointerCapture(event.pointerId);
    hero.onpointermove = (e) => {
      if (e.pointerId !== event.pointerId) return;
      move(
        x + (100 * (e.clientX - event.clientX)) / box.clientWidth,
        y + (100 * (e.clientY - event.clientY)) / box.clientHeight,
      );
      const direction = pos.x >= 90 ? 1 : pos.x <= 10 ? -1 : 0;
      if (direction !== edge) {
        cancelAnimationFrame(frame);
        edge = direction;
        if (edge) glide();
      }
    };
    hero.onlostpointercapture = () => {
      cancelAnimationFrame(frame);
      hero.onpointermove = null;
      save();
    };
  };
  box.addEventListener("click", (event) => {
    if (event.target.closest(".prop")) return;
    const rect = box.getBoundingClientRect();
    move(
      ((event.clientX - rect.left) * 100) / rect.width,
      ((event.clientY - rect.top) * 100) / rect.height,
      true,
    );
    save();
  });
}
