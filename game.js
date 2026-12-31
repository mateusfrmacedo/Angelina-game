const $ = (id) => document.getElementById(id),
  app = $("app"),
  book = $("book"),
  sound = $("sound");
let rooms = ["Quarto", "Sala", "Cozinha", "Ateliê", "Garagem"],
  groups = ["Móveis", "Enfeites", "Bonecas", "Look", "Pets", "Casa"],
  lists = [
    "Cama Sofá Poltrona Mesa Banco Armário Cômoda Estante Geladeira Fogão TV Abajur Panorâmica Duplex Recamier Escrivaninha Pufe Berço",
    "Planta Flores Luz Tapete Quadro Espelho Livros Gato Urso",
    "Bia Lua Mel",
  ].map((x) => x.split(" "));
let tasks = [
  "Pinte a parede",
  "Escolha uma blusa",
  "Adote um pet",
  "Coloque um móvel",
  "Escolha um enfeite",
  "Convide uma boneca",
  "Mude o piso",
  "Escolha um sapato",
  "Arraste um objeto",
  "Mude o tamanho de um móvel",
  "Escolha um óculos",
  "Troque a estampa",
];
let item = (n, x, y, h, c = 0) => ({ n, x, y, h, c, d: 0 });
let state = JSON.parse(localStorage.angelGame || "null") || {
  name: "Angelina",
  look: [0, 0, 0, 0],
  ink: [],
  print: 0,
  done: [],
  looks: [],
  room: 0,
  home: rooms.map((_, i) => ({
    wall: i,
    floor: 3,
    size: 1,
    stuff: [
      item("Tapete", 50, 91, 39, i),
      item(["Cama", "Sofá", "Fogão", "Mesa", "Carro"][i], 25, 81, 36, i),
      item("Planta", 84, 74, 30, 2),
      item("Eu", 56, 89, 67),
    ],
  })),
};
let tab = 0,
  part = 0,
  sel = -1,
  audio,
  muted = false;
function pop(f = 460) {
  if (muted || !window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume();
  let o = audio.createOscillator(),
    v = audio.createGain(),
    t = audio.currentTime;
  o.frequency.value = f;
  o.frequency.exponentialRampToValueAtTime(f * 1.85, t + 0.12);
  v.gain.value = 0.07;
  v.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  o.connect(v).connect(audio.destination);
  o.start();
  o.stop(t + 0.26);
}
function speaker() {
  sound.innerHTML = svg(
    p("M3 10H8L14 5V23L8 18H3Z", "#9447da") +
      p(
        muted
          ? "M19 10L26 18M19 18L26 10"
          : "M18 10Q22 14 18 18M22 6Q30 14 22 22",
      ),
    "0 0 29 29",
  );
}
sound.onclick = () => {
  muted = !muted;
  speaker();
  pop();
};
speaker();
const save = () => (localStorage.angelGame = JSON.stringify(state)),
  btn = (label, action, on = false) =>
    `<button class="${on ? "on" : ""}" onclick="${action}">${label}</button>`,
  esc = (x) =>
    x
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
function modal(html) {
  book.className = "";
  book.innerHTML = html;
  book.showModal();
}
function intro() {
  pop();
  modal(
    '<h2>Como você se chama?</h2><input maxlength="18" style="user-select:text;font:inherit;width:90%;padding:12px;border-radius:16px;color:inherit" id="nome" value="' +
      esc(state.name) +
      '"><p>Depois de ler <i>Diário de Pilar na Amazônia</i>, de Flávia Lins e Silva, encontrei uma chave dentro do meu diário. Ela abriu uma casinha à beira do rio! No Diário e mapa, vou viajar pelas páginas do livro. Em casa, cada três estrelas das tarefas fazem nascer um novo cômodo.</p>' +
      btn("Vamos brincar!", "begin()", true),
  );
}
function begin() {
  state.name = $("nome").value.trim() || "Angelina";
  book.close();
  draw();
  if (!state.done.length && !trip.step) journal();
}
function cover() {
  app.innerHTML =
    '<div id="cover"><button aria-label="Tela cheia" style="position:absolute;right:80px;top:13px;width:52px;height:52px;border-radius:50%;padding:0" onclick="full()">⛶</button><div id="logo"><h1><span>Casa da</span>Angelina</h1><div id="sub">Aventura na Amazônia</div><button class="primary" id="start" onclick="intro()">▶ Iniciar</button></div>' +
    [
      [9, 31],
      [44, 26],
      [48, 54],
      [14, 66],
      [76, 52],
      [87, 29],
    ]
      .map(
        ([x, y], i) =>
          `<b class="spark" style="top:${y}%;left:${x}%;font-size:${3 + (i % 2)}vw;animation-delay:-${i * 0.47}s">✦</b>`,
      )
      .join("") +
    "</div>";
}
cover();
const room = () => state.home[state.room],
  count = () => state.done.length;
function houseTasks() {
  modal(
    "<h2>Diário de " +
      esc(state.name) +
      "</h2><p>" +
      [
        "A chave brilhou! Vou dar cor ao meu quarto e escolher um amigo para explorar a floresta.",
        "Um tucano trouxe sementes para a sala. Vou preparar uma festa para as bonecas!",
        "A cozinha apareceu! O cheiro de bolo de banana chamou os bichinhos do rio.",
        "Uma borboleta deixou retalhos no ateliê. Hora de criar um look de viagem!",
        "Encontrei o carro mágico! Na garagem posso tocar nele para pintar e trocar o adesivo. A casa está completa!",
      ][Math.floor(count() / 3)] +
      "</p>" +
      tasks
        .map(
          (t, i) =>
            '<div style="text-align:left">' +
            (state.done.includes(i) ? "⭐ " : "☆ ") +
            t +
            "</div>",
        )
        .join("") +
      btn("Mapa", "journal()") +
      btn("Brincar", "book.close()", true) +
      btn("Mudar nome", "intro()") +
      btn("Capa", "book.close();cover()"),
  );
}
function visit() {
  modal(
    "<h2>Minha casa</h2>" +
      rooms
        .map((x, i) =>
          btn(
            x + (count() < 3 * i ? " 🔒 " + 3 * i + " ⭐" : ""),
            count() < 3 * i
              ? "houseTasks()"
              : "state.room=" + i + ";book.close();change(0)",
            i === state.room,
          ),
        )
        .join("") +
      btn("Voltar", "book.close()"),
  );
}
function award(i) {
  if (i >= 0 && !state.done.includes(i)) {
    state.done.push(i);
    pop(820);
    if (count() % 3 === 0)
      modal(
        "<h2>⭐ " +
          rooms[count() / 3] +
          " liberada!</h2>" +
          btn("Conhecer", "visit()", true) +
          btn("Depois", "book.close()"),
      );
  } else pop();
  draw();
}
function change(i) {
  tab = i;
  document.querySelector("aside").scrollLeft = 0;
  sel = -1;
  draw();
}
function add(n) {
  let a = room().stuff;
  if (pets.includes(n)) {
    state.pet = n;
    state.home.forEach((h) => {
      let buddy = h.stuff.find((o) => pets.includes(o.n));
      if (buddy) buddy.n = n;
      else h.stuff.push(item(n, 71, 92, 23, 1));
    });
    sel = a.findIndex((o) => o.n === n);
    award(2);
    return;
  }
  a.push(
    item(n, 35 + Math.random() * 30, 80, tab === 0 ? 32 : 22, a.length % 6),
  );
  sel = a.length - 1;
  award(tab + 3);
}
function paint(action) {
  return colors
    .map((c, i) =>
      btn(
        '<div style="width:32px;height:32px;border-radius:50%;background:' +
          c +
          '"></div>',
        action.replace("@", i),
      ),
    )
    .join("");
}
let wardrobe = [
    "Blusa",
    "Parte de baixo",
    "Óculos",
    "Sapato",
    "Estampa",
    "Brincos",
    "Cabelo",
    "Chapéu",
    "Favoritos",
  ],
  styles = [
    ["Babado", "Camiseta", "Regata", "Vestido", "Moletom"],
    ["Short", "Calça", "Saia", "Bermuda", "Jardineira", "Short esportivo"],
    ["Sem", "Redondo", "Oval", "Quadrado", "Sol"],
    ["Tênis", "Floral", "Bota", "Cano alto"],
    ["Margaridas", "Coração", "Listras", "Lisa"],
    ["Sem", "Pérolas", "Argolas", "Flores"],
    ["Preso", "Maria-chiquinha", "Coques", "Tranças"],
    ["Sem", "Boné", "Praia", "Tiara", "Gorro"],
  ];
function wear(i) {
  if (part === 4) state.print = i;
  else {
    state.look[part] = i;
    state.ink[part] = null;
    if (part === 1 && state.look[0] === 3) state.look[0] = 1;
  }
  award([1, -1, 10, 7, 11, -1, -1, -1][part]);
}
function favorite(i) {
  if (i < 0)
    state.looks.push(
      JSON.stringify({ look: state.look, ink: state.ink, print: state.print }),
    );
  else Object.assign(state, JSON.parse(state.looks[i]));
  draw();
}
function menu() {
  if (tab === 3)
    return (
      btn("‹ " + wardrobe[part] + " ▾", "pick() ", true) +
      (part === 8
        ? btn("＋ Salvar", "favorite(-1)") +
          state.looks
            .map((_, i) => btn("♥ " + (i + 1), "favorite(" + i + ")"))
            .join("")
        : styles[part]
            .map((s, i) =>
              btn(
                s,
                "wear(" + i + ")",
                i === (part === 4 ? state.print : state.look[part] || 0),
              ),
            )
            .join("") +
          (part !== 4 ? paint("state.ink[part]=colors[@];draw()") : ""))
    );
  if (tab === 5)
    return (
      btn("Janelas", "finishMenu(0)") +
      btn("Papel de parede", "finishMenu(1)") +
      btn("Revestimento", "finishMenu(2)") +
      btn("Parede", "palette(0)") +
      btn("Piso", "palette(1)") +
      ["Pequeno", "Médio", "Grande"]
        .map((s, i) =>
          btn(
            s,
            "room().size=" + [1.23, 1, 0.8][i] + ";draw()",
            room().size === [1.23, 1, 0.8][i],
          ),
        )
        .join("")
    );
  return (tab === 4 ? pets : lists[tab])
    .map((n, i) =>
      btn(
        (tab === 4 ? pet(n, colors[i]) : furniture(n, colors[i % 6])) + n,
        "add('" + n + "')",
        state.pet === n,
      ),
    )
    .join("");
}
function pick() {
  modal(
    wardrobe
      .map((x, i) =>
        btn(
          x,
          "part=" +
            i +
            ";document.querySelector('aside').scrollLeft=0;book.close();draw()",
          part === i,
        ),
      )
      .join(""),
  );
}
function palette(i) {
  modal(
    "<h2>Escolha uma cor</h2>" +
      paint(
        [
          "room().wall=@;book.close();award(0)",
          "room().floor=@;book.close();award(6)",
          "room().stuff[sel].c=@;book.close();draw()",
        ][i],
      ) +
      btn("Voltar", "book.close()"),
  );
}
function edit(k) {
  let a = room().stuff,
    o = a[sel];
  if (!k) {
    a.splice(sel, 1);
    sel = -1;
  } else o.h = Math.max(13, Math.min(75, o.h + k));
  award(k && lists[0].includes(o.n) ? 9 : -1);
}
function draw() {
  let scrollMenu = document.querySelector("aside")?.scrollLeft || 0;
  save();
  let h = room(),
    o = h.stuff[sel],
    dressing = tab === 3;
  app.innerHTML =
    "<main><header>" +
    btn("⌂ " + rooms[state.room], "visit()") +
    btn(esc(state.name), "intro()") +
    btn("⭐ " + count() + " · Tarefas", "houseTasks()") +
    btn("Diário e mapa", "journal()", true) +
    btn("⛶", "full()") +
    '</header><section id="scene" style="background-color:color-mix(in srgb,' +
    colors[h.wall] +
    ' 43%,white)"><div id="floor" style="background-color:' +
    colors[h.floor] +
    '"></div><div id="window"></div>' +
    h.stuff
      .map(({ n, x, y, c, d, h: size }, i) => {
        let me = n === "Eu";
        if (dressing && !me) return "";
        return `<div class="item ${i === sel ? "chosen" : ""}" data-i="${i}" style="left:${dressing ? 50 : x}%;top:${dressing ? 99 : y}%;height:${dressing ? 98 : size * h.size}%;z-index:${me ? 2 : n === "Tapete" ? 0 : 1}">${me ? styled() : pets.includes(n) ? pet(n, colors[c]) : furniture(n, colors[c], d)}</div>`;
      })
      .join("") +
    '</section><div id="tools"></div><aside>' +
    menu() +
    "</aside><nav>" +
    groups.map((x, i) => btn(x, "change(" + i + ")", tab === i)).join("") +
    "</nav></main>";
  if (o && !dressing)
    $("tools").innerHTML =
      '<footer style="bottom:calc(clamp(90px,17vh,158px) + 68px);position:fixed">' +
      (o.n === "Eu"
        ? btn("Trocar roupa", "change(3)")
        : btn("Cor", "palette(2)") +
          btn("−", "edit(-5)") +
          btn("+", "edit(5)") +
          (o.n === "Carro"
            ? btn(
                "Adesivo",
                "let car=room().stuff[sel];car.d=(car.d+1)%3;draw()",
              )
            : pets.includes(o.n)
              ? btn(
                  "♥ Carinho",
                  "pop(730);document.querySelector('.chosen').animate([{scale:1},{scale:1.1},{scale:1}],500)",
                )
              : btn("Guardar", "edit(0)"))) +
      btn("✓", "sel=-1;draw()") +
      "</footer>";
  let scene = $("scene");
  decorate(h);
  document.querySelector("aside").scrollLeft = scrollMenu;
  if (!dressing) {
    scene.style.width = (h.size > 1 ? 80 : h.size === 1 ? 92 : 100) + "%";
    scene.style.alignSelf = "center";
    scene.style.borderRadius = "18px";
    scene.style.border = "4px solid white";
  }
  scene.onpointerdown = (ev) => {
    if (dressing) return;
    let el = ev.target.closest(".item");
    if (!el) {
      sel = -1;
      draw();
      return;
    }
    sel = +el.dataset.i;
    let obj = h.stuff[sel],
      box = scene.getBoundingClientRect(),
      { x, y } = obj,
      moved = false;
    el.setPointerCapture(ev.pointerId);
    el.onpointermove = (a) => {
      let dx = a.clientX - ev.clientX,
        dy = a.clientY - ev.clientY;
      if (Math.abs(dx) + Math.abs(dy) < 5) return;
      moved = true;
      obj.x = Math.max(8, Math.min(92, x + (100 * dx) / box.width));
      obj.y = Math.max(
        Math.min(97, obj.h * h.size),
        Math.min(99, y + (100 * dy) / box.height),
      );
      el.style.left = obj.x + "%";
      el.style.top = obj.y + "%";
    };
    el.onpointerup = el.onpointercancel = () => award(moved ? 8 : -1);
  };
}
async function full() {
  let root = document.documentElement;
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement)
      await (document.exitFullscreen || document.webkitExitFullscreen).call(
        document,
      );
    else
      await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
  } catch {
    modal(
      "<p>No Safari, toque em Compartilhar → Adicionar à Tela de Início. Abra pelo ícone da Angelina para jogar em tela cheia.</p>" +
        btn("Entendi", "book.close()"),
    );
  }
}
function finishMenu(i) {
  let choices = [
    ["Arco", "Redonda", "Panorâmica", "Com cortinas", "Sem janela"],
    ["Bolinhas", "Listras", "Liso", "Xadrez"],
    ["Madeira", "Azulejo", "Tapete", "Espinha de peixe"],
  ];
  modal(
    "<h2>" +
      ["Janela", "Papel de parede", "Revestimento"][i] +
      "</h2>" +
      choices[i]
        .map((n, j) =>
          btn(
            n,
            "room().finish[" + i + "]=" + j + ";book.close();draw()",
            room().finish[i] === j,
          ),
        )
        .join(""),
  );
}
function decorate(h) {
  let [a, b, c] = (h.finish ??= [0, 0, 0]),
    win = $("window");
  if (a === 1)
    win.style.cssText =
      "border-radius:50%;width:auto;aspect-ratio:1;left:50%;transform:translateX(-50%)";
  if (a === 2) win.style.cssText = "width:56%;left:22%;border-radius:12px";
  if (a === 3) win.innerHTML = "<i></i><i></i>";
  if (a === 4) win.hidden = true;
  if (b)
    $("scene").style.backgroundImage = [
      "",
      "repeating-linear-gradient(90deg,#ffffff44 0 24px,transparent 24px 48px)",
      "none",
      "repeating-linear-gradient(#fff3 0 21px,transparent 21px 42px),repeating-linear-gradient(90deg,#fff3 0 21px,transparent 21px 42px)",
    ][b];
  if (c)
    $("floor").style.backgroundImage = [
      "",
      "repeating-linear-gradient(#fff8 0 2px,transparent 2px 50px),repeating-linear-gradient(90deg,#fff8 0 2px,transparent 2px 50px)",
      "repeating-radial-gradient(#fff5,#54221a11 2px)",
      "repeating-linear-gradient(45deg,#65312833 0 3px,transparent 3px 25px),repeating-linear-gradient(-45deg,#65312822 0 3px,transparent 3px 25px)",
    ][c];
}
