rooms.push("Banheiro", "Jardim", "Escola");
const keysNeeded = [0, 3, 6, 9, 12, 0, 0, 0];
colors.push(
  "#e54365",
  "#f89d6a",
  "#ffda88",
  "#d4e66c",
  "#67bf73",
  "#2e9477",
  "#30adcf",
  "#376abe",
  "#674cb2",
  "#e899fa",
  "#cf66ac",
  "#995237",
  "#dec1a1",
  "#c1ced9",
  "#fdfcff",
  "#434159",
);
const onlyHere = {};
function limit(names, ...ids) {
  for (const name of names) onlyHere[name] = ids;
}
limit(["Berço", "Beliche", "Cama", "Dossel", "Cabana"], 0);
limit(
  [
    "Geladeira",
    "Duplex",
    "Fogão",
    "Pia",
    "Ilha",
    "Forno",
    "Liquidificador",
    "Torradeira",
    "Cafeteira",
    "Microondas",
  ],
  2,
);
limit(["Banheira", "Chuveiro", "Pia de banho"], 5);
limit(["Fonte", "Cerca", "Casinha de pássaro"], 6);
limit(["Cinema", "Canto"], 1);
limit(["Lavadora"], 4, 5);
limit(["Penteadeira"], 0, 3);
limit(["Frigobar"], 1, 2, 4);
limit(["Rede"], 0, 6);
limit(["Escrivaninha"], 0, 3);
const allowed = (n) => !onlyHere[n] || onlyHere[n].includes(state.room);
function checkLocation(n) {
  if (allowed(n)) return true;
  modal(
    "<h2>" +
      (labels[n] || n) +
      "</h2><p>Onde posso colocar?</p>" +
      onlyHere[n]
        .map((i) =>
          btn(
            rooms[i] +
              (count() < keysNeeded[i] ? " 🔒 " + keysNeeded[i] + " ⭐" : ""),
            count() < keysNeeded[i] ? "houseTasks()" : "goRoom(" + i + ",true)",
            true,
          ),
        )
        .join("") +
      btn("Voltar", "book.close()"),
  );
  return false;
}
function goRoom(i, keep = false) {
  if (count() < keysNeeded[i]) return houseTasks();
  const play = state.playing;
  state.room = i;
  sel = -1;
  if (!keep) tab = 0;
  state.playing = play;
  book.close();
  pop();
  draw();
}
const layouts = [
  [0, 3, 3, 0, 0, 0],
  [1, 20, 2, 1, 3, 2],
  [2, 6, 0, 3, 1, 1],
  [3, 17, 1, 0, 0, 5],
  [4, 21, 2, 2, 1, 7],
  [14, 4, 1, 3, 1, 8],
  [11, 12, 2, 2, 2, 4],
  [10, 20, 0, 2, 0, 5],
];
const starter = [
  [],
  [
    ["Cinema", 30, 61, 39, 7],
    ["Luz", 68, 70, 43, 3],
    ["Poltrona", 84, 86, 31, 0],
  ],
  [
    ["Geladeira", 85, 69, 52, 5],
    ["Pia", 68, 70, 34, 2],
    ["Ilha", 40, 91, 31, 20],
    ["Laranja", 40, 72, 12, 3],
  ],
  [
    ["Escrivaninha", 77, 76, 40, 1],
    ["Tintas", 79, 49, 14, 0],
    ["Cadeira escolar", 70, 90, 27, 4],
    ["Quadro", 25, 35, 23, 5],
  ],
  [
    ["Lavadora", 79, 77, 41, 14],
    ["Banco", 60, 95, 25, 5],
  ],
  [
    ["Banheira", 31, 85, 46, 4],
    ["Pia de banho", 79, 78, 35, 2],
    ["Espelho", 79, 41, 28, 3],
    ["Toalhas", 17, 78, 18, 1],
  ],
  [
    ["Fonte", 59, 65, 25, 4],
    ["Girassol", 91, 66, 32, 1],
    ["Regador", 14, 85, 19, 0],
    ["Casinha pet", 33, 83, 24, 5],
  ],
  [
    ["Carteira escolar", 26, 79, 33, 2],
    ["Cadeira escolar", 37, 89, 26, 5],
    ["Globo", 24, 61, 19, 1],
    ["Estante escolar", 81, 76, 36, 3],
    ["Mochila", 68, 89, 22, 1],
  ],
];
for (let i = 0; i < rooms.length; i++) {
  const [wall, floor, windowType, paper, tile, view] = layouts[i];
  const h = (state.home[i] ??= {
    wall,
    floor,
    size: 1,
    stuff: [item("Eu", 51, 86, i === 6 ? 48 : 67)],
  });
  if (h.layout) continue;
  const untouched = !state.started || i >= 5;
  if (untouched) {
    h.wall = wall;
    h.floor = floor;
    h.finish = [windowType, paper, tile];
    h.view = view;
    if (i > 0 && i < 5 && !state.started) {
      let [, main, plant, me] = h.stuff;
      Object.assign(main, {
        x: [0, 30, 22, 27, 32][i],
        y: [0, 89, 73, 81, 83][i],
        h: [0, 37, 38, 40, 48][i],
      });
      Object.assign(plant, { x: [0, 91, 12, 87, 12][i], h: 23 });
      me.x = 52;
      if (i === 2 || i === 4) h.stuff.shift();
    }
    h.stuff.push(...starter[i].map((v) => item(...v)));
  }
  if (state.pet && !h.stuff.some((o) => pets.includes(o.n)))
    h.stuff.push(item(state.pet, 67, 95, 23, 1));
  h.layout = 1;
}
const doorNames = ["Arco", "Madeira", "Vidro", "Coração", "Estrela"];
function doorMenu() {
  modal(
    "<h2>Minha porta</h2>" +
      doorNames
        .map((name, i) =>
          btn(
            name,
            "room().door=" + i + ";book.close();draw()",
            i === (room().door ?? state.room % 5),
          ),
        )
        .join("") +
      "<p>Cor da porta</p>" +
      paint("room().doorColor=@;book.close();draw()") +
      btn("Voltar", "book.close()"),
  );
}
function interior(h) {
  const sc = $("scene"),
    i = state.room;
  sc.dataset.room = i;
  if (i === 6) sc.style.background = scenery[h.view ?? 4];
  const win = $("window");
  if (h.finish[0] !== 2 && h.finish[0] !== 4) {
    if (i === 2 || i === 4) {
      win.style.left = i === 4 ? "65%" : "53%";
      win.style.width = "21%";
      win.style.height = "30%";
      win.style.top = "8%";
    }
    if (i === 5) win.style.height = "28%";
  }
  if (i === 7) {
    if (h.finish[0] !== 2) {
      win.style.left = "64%";
      win.style.width = "19%";
      win.style.height = "31%";
    }
    sc.insertAdjacentHTML(
      "beforeend",
      '<button class="lesson" onclick="lesson()">Estudar</button>',
    );
  }
  const door = h.door ?? i % 5,
    color = colors[h.doorColor ?? [1, 18, 2, 0, 5, 4, 20, 2][i]];
  const emblem = ["✿", "✦", "✧", "♥", "★"][door];
  const fixed = [
    '<div class="moon">☾<small> ✧ ⋆</small></div>',
    '<div class="paneling"></div><div class="pendant"></div>',
    '<div class="kitchenTile"></div><div class="cupboards"><b></b><b></b><b></b></div>',
    '<div class="flags">' +
      ["#e77ba7", "#6bc6cb", "#fed15c", "#b293dc", "#ed8973", "#78c19a"]
        .map((v) => '<b style="background:' + v + '"></b>')
        .join("") +
      '</div><div class="peg">✂　✎　✐</div>',
    '<div class="shutter"></div><div class="stripe"></div>',
    '<div class="bubbles">◯　◌<br>　◯　○</div><div class="bathTrim"></div>',
    '<div class="fence"></div>',
    '<div class="schoolBoard">A B C　✩　1 2 3</div>',
  ];
  sc.insertAdjacentHTML(
    "afterbegin",
    '<div class="fixture">' + fixed[i] + "</div>",
  );
  sc.insertAdjacentHTML(
    "beforeend",
    '<button aria-label="Porta para outros cômodos" class="passage door' +
      door +
      '" style="--paint:' +
      color +
      '" onclick="visit()"><span>' +
      emblem +
      "</span><b></b></button>",
  );
}
pets.push(
  "Leão",
  "Macaco",
  "Tucano",
  "Galinha",
  "Ovelha",
  "Capivara",
  "Arara",
  "Panda",
);
function wildlife(n, c) {
  const i = pets.indexOf(n) - 7;
  const fur = [
      "#ffbe58",
      "#9b6042",
      "#453451",
      "#fff4df",
      "#fff9e8",
      "#c18b60",
      "#e95256",
      "#fffaf2",
    ][i],
    milk = "#fff4cc";
  const eyes = pair(
    (j) =>
      e(48 + 24 * j, 43, 4.6, 5.7, dark) +
      e(47 + 24 * j, 41, 1.8, 1.8, "white"),
  );
  const fluff = (x, y, a, b, color) =>
    Array.from({ length: 12 }, (_, j) =>
      e(
        x + a * Math.cos((j * Math.PI) / 6),
        y + b * Math.sin((j * Math.PI) / 6),
        11,
        11,
        color,
      ),
    ).join("");
  let animal =
    e(60, 72, 30, 23, fur) + pair((j) => e(42 + 36 * j, 90, 11, 7, fur));
  if (i === 1)
    animal += line("M86 79C119 76 115 33 102 49Q96 56 104 59", fur, 8);
  if (i === 4) animal += fluff(60, 68, 28, 14, w);
  if ([2, 3, 6].includes(i))
    animal += pair((j) =>
      e(34 + 52 * j, 65, 11, 19, i === 6 ? "#387ccb" : fur),
    );
  animal += r(39, 69, 42, 10, c) + e(60, 79, 5, 5, gold);
  if (i === 0)
    animal += fluff(60, 40, 32, 27, "#d37839") + e(60, 40, 35, 32, "#d37839");
  if ([0, 1, 4, 5, 7].includes(i))
    animal += pair(
      (j) =>
        e(
          31 + j * 58,
          i === 1 ? 43 : 24,
          i === 1 ? 15 : 10,
          i === 1 ? 16 : 11,
          i === 7 ? dark : fur,
        ) + e(31 + j * 58, i === 1 ? 43 : 24, 6, 6, i === 7 ? dark : "#edaa8a"),
    );
  if (i === 3)
    animal += e(60, 14, 8, 12, "#ec5a58") + e(48, 17, 8, 10, "#ec5a58");
  animal += e(60, 43, 31, 28, fur);
  if (i === 1 || i === 6)
    animal += pair((j) => e(49 + j * 22, 43, 15, 17, milk));
  if (i === 7) animal += pair((j) => e(46 + j * 28, 43, 10, 12, dark));
  if (i === 4)
    animal +=
      e(60, 47, 23, 22, "#76534f") + pair((j) => e(49 + j * 22, 25, 13, 10, w));
  if (i === 2)
    return svg(
      animal +
        e(67, 47, 21, 22, milk) +
        e(60, 38, 5, 6, dark) +
        e(59, 37, 2, 2, w) +
        p("M71 36Q116 29 117 56Q97 47 73 55Z", "#ff9629") +
        p("M102 38Q116 42 117 56L105 52Z", dark),
    );
  animal += eyes;
  if (i === 3 || i === 6) animal += p("M48 53Q60 45 72 53L60 65Z", gold);
  else
    animal +=
      e(60, 58, i === 5 ? 19 : 13, 10, i === 5 ? "#885340" : milk) +
      e(60, 54, 5, 3, dark) +
      p("M55 60Q60 65 65 60");
  return svg(animal);
}
