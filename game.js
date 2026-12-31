const $ = (id) => document.getElementById(id),
  app = $("app"),
  book = $("book");
let rooms = ["Quarto", "Sala", "Cozinha", "Ateliê", "Garagem"],
  groups = [
    "Móveis",
    "Enfeites",
    "Bonecas",
    "Guarda-roupa",
    "Pets",
    "Casa",
    "Frutas",
    "Natal",
  ],
  lists = [
    "",
    "Planta Flores Luz Tapete Quadro Espelho Livros Gato Urso",
    "Bia Lua Mel",
  ].map((x) => x.split(" "));
let item = (n, x, y, h, c = 0) => ({ n, x, y, h, c, d: 0 });
let state = JSON.parse(localStorage.angelGame || "null") || {
  name: "",
  look: [14, 0, 0, 4, 0, 1, 13, 0, 0, 0, 0, 12],
  ink: [],
  print: 3,
  looks: [],
  room: 0,
  home: rooms.map((_, i) => ({
    wall: i,
    floor: 3,
    size: 1,
    stuff: [
      item("Tapete", 50, 91, 39, i),
      item(["Cama", "Sofá", "Fogão", "Mesa", "Carro"][i], 25, 81, 36, i),
      item("Planta", i === 0 ? 90 : 84, 74, 30, 2),
      ...(i === 0
        ? [
            item("Quadro", 19, 34, 23, 1),
            item("Abajur", 76, 61, 20, 1),
            item("Cabeceira", 76, 77, 25, 2),
            item("Urso", 38, 86, 18, 3),
            item("Pisca-pisca", 82, 27, 28, 1),
          ]
        : []),
      item("Eu", 56, 89, 67),
    ],
  })),
};
state.points ??= 0;
let tab = 0,
  part = 0,
  sel = -1,
  audio,
  muted = state.muted ?? localStorage.angelMuted === "true";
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
function settingsMenu() {
  modal(
    '<div class="preferences"><h2>Configurações</h2>' +
      '<button id="sound" onclick="toggleAudio()"></button>' +
      (state.started ? btn("💾 Salvar progresso", "manualSave()") : "") +
      ($("scene") || $("panorama")
        ? btn("⌂ Tela inicial", "book.close();cover()")
        : "") +
      (state.started
        ? btn(
            state.people.length ? "Meus avatares" : "Meu avatar",
            "profiles()",
          )
        : "") +
      btn("↻ Atualizar jogo", "refreshGame()") +
      '<output id="saveNote" aria-live="polite"></output>' +
      btn("Voltar", "book.close()", true) +
      "</div>",
  );
  soundLabel();
}
function soundLabel() {
  $("sound").textContent = muted ? "🔇 Ativar som" : "🔊 Desativar som";
  $("sound").setAttribute("aria-pressed", String(!muted));
}
function toggleAudio() {
  muted = !muted;
  if (muted) window.speechSynthesis?.cancel();
  soundLabel();
  if (state.started) save();
  else
    try {
      localStorage.angelMuted = String(muted);
    } catch {
      $("saveNote").textContent = "Som alterado só nesta sessão.";
    }
  if (!muted) pop();
}
function manualSave() {
  const ok = save();
  $("saveNote").textContent = ok
    ? "✓ Progresso salvo neste aparelho!"
    : "Não foi possível salvar. Tente novamente.";
  return ok;
}
async function refreshGame() {
  if (state.started && !manualSave()) return;
  const url = new URL(location.href);
  url.searchParams.set("v", Date.now());
  const note = $("saveNote");
  note.textContent = "Buscando novidades…";
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok || !(await response.text()).includes('id="app"'))
      throw Error();
    if (note.isConnected && book.open) location.replace(url);
  } catch {
    note.textContent =
      "Não consegui atualizar. Confira a internet e tente de novo.";
  }
}
async function preferLandscape() {
  try {
    await screen.orientation?.lock?.("landscape");
  } catch {
    // Browsers without orientation lock use the rotate prompt.
  }
}
preferLandscape();
document.addEventListener("fullscreenchange", () => {
  if (document.fullscreenElement) preferLandscape();
});
if (state.started === undefined && localStorage.angelGame) state.started = true;
const save = () => {
    if (!$("cover")) {
      state.tab = tab;
      state.part = part;
    }
    state.muted = muted;
    try {
      localStorage.angelGame = JSON.stringify(state);
      $("storageError")?.remove();
      return true;
    } catch {
      if (!$("storageError"))
        document.body.insertAdjacentHTML(
          "beforeend",
          '<div id="storageError">O navegador não conseguiu salvar a partida.</div>',
        );
      return false;
    }
  },
  btn = (label, action, on = false) =>
    `<button class="${on ? "on" : ""}" onclick="${action}">${label}</button>`,
  esc = (x) =>
    x
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll('"', "&quot;");
function modal(html) {
  book.className = "";
  book.innerHTML =
    '<div class="modalBody">' +
    html +
    '</div><button class="exitDialog" onclick="book.close()">✕ Sair</button>';
  book.showModal();
}
function intro() {
  pop();
  modal(
    '<h2>Como você se chama?</h2><input maxlength="18" autocomplete="off" style="user-select:text;font:inherit;width:90%;padding:12px;border-radius:16px;color:inherit" id="nome" placeholder="Digite seu nome" onkeydown="if(event.key===&quot;Enter&quot;)begin()"><div id="nameHint"></div><p>Todos os cômodos estão abertos. Toque em uma porta para escolher aonde ir.</p>' +
      btn("Vamos brincar!", "begin()", true) +
      (state.started ? btn("Voltar", "book.close()") : ""),
  );
}
function begin() {
  const typed = $("nome").value.trim();
  if (!typed) {
    $("nameHint").textContent = "Escolha um nome para brincar";
    $("nome").focus();
    return;
  }
  state.started = true;
  state.name = typed;
  book.close();
  draw();
  setTimeout(remind, 1700);
}
function cover() {
  $("pause")?.remove();
  stopRain();
  app.innerHTML =
    '<div id="cover"><button aria-label="Tela cheia" style="position:absolute;right:80px;top:13px;width:52px;height:52px;border-radius:50%;padding:0" onclick="full()">⛶</button><div id="logo"><h1><span>Casa da</span>Angelina</h1><div id="sub">Minha casa, meu estilo</div><button class="primary" id="start" onclick="intro()">▶ Iniciar</button></div>' +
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
  $("cover").insertAdjacentHTML(
    "beforeend",
    '<div class="welcomeDoll">' +
      styled(state, undefined, "coverLook") +
      "</div>",
  );
  if (state.started) {
    $("start").textContent = "▶ Continuar";
    $("start").onclick = resume;
  }
}

const room = () => state.home[state.room];
function visit() {
  modal(
    "<h2>Minha casa</h2>" +
      rooms
        .map((x, i) => btn(x, "goRoom(" + i + ")", i === state.room))
        .join("") +
      btn("Voltar", "book.close()"),
  );
}
function applyEdit() {
  pop();
  draw();
}
function change(i) {
  state.playing = false;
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
    applyEdit();
    return;
  }
  a.push(
    item(n, 35 + Math.random() * 30, 80, tab === 0 ? 32 : 22, a.length % 6),
  );
  sel = a.length - 1;
  applyEdit();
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
    ["Babado", "Camiseta", "Regata", "Vestido", "Moletom", "Festa"],
    [
      "Short",
      "Calça",
      "Saia",
      "Bermuda",
      "Jardineira",
      "Short esportivo",
      "Saia plissada",
    ],
    [
      "Sem",
      "Redondo",
      "Oval",
      "Quadrado",
      "Sol",
      "Gatinho",
      "Hexagonal",
      "Coração",
      "Aviador",
    ],
    ["Tênis", "Floral", "Bota", "Cano alto", "Sapatilha", "Botinha"],
    ["Margaridas", "Coração", "Listras", "Lisa", "Poás", "Estrelas"],
    [
      "Sem",
      "Pérolas",
      "Argolas",
      "Flores",
      "Corações",
      "Gotas",
      "Estrelas",
      "Borboletas",
      "Cristais",
    ],
    ["Preso", "Maria-chiquinha", "Coques", "Tranças", "Solto", "Ondas"],
    ["Sem", "Boné", "Praia", "Tiara", "Gorro", "Laço"],
  ];
function wear(i) {
  if (part === 4) {
    state.print = i;
    state.textiles[0] = null;
  } else {
    if (part === 0 && i >= 10) {
      state.print = 3;
      state.textiles[0] = null;
    }
    state.look[part] = i;
    if (part === 10 && i === 9) state.blink = true;
    state.ink[part] = null;
    if (part === 1 && isDress(state.look[0])) state.look[0] = 1;
  }
  if (part !== 10) react();
  applyEdit();
}
function favorite(i) {
  if (i < 0)
    state.looks.push(
      JSON.stringify({
        look: state.look,
        ink: state.ink,
        print: state.print,
        textiles: state.textiles,
      }),
    );
  else Object.assign(state, { textiles: [] }, JSON.parse(state.looks[i]));
  draw();
}
function menu() {
  if (tab >= 8) return moreMenu();
  if (tab >= 6) return bonusMenu();
  if (tab === 0) return roomShortcuts() + sectionMenu();
  if (tab === 3) return "";
  if (tab === 5)
    return (
      btn("Clima", "weather()") +
      btn("Céu", "skyOptions()") +
      (state.room === 6
        ? btn("Fachada", "facadeMenu()") +
          btn("Piscina e quintal", "catalog(0)")
        : btn("Portas", "doorMenu()") + btn("Ir ao jardim", "goRoom(6,true)")) +
      btn(state.room === 6 ? "Paisagem" : "Vista da janela", "viewMenu()") +
      (state.room === 6
        ? ""
        : btn("Janelas", "finishMenu(0)") +
          btn("Papel de parede", "finishMenu(1)") +
          btn("Revestimento", "finishMenu(2)") +
          btn("Parede", "palette(0)")) +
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
function palette(i) {
  modal(
    "<h2>Escolha uma cor</h2>" +
      paint(
        [
          "room().wall=@;book.close();applyEdit()",
          "room().floor=@;book.close();applyEdit()",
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
  } else {
    o.h = Math.max(13, Math.min(75, o.h + k));
    o.y = Math.max(o.y, o.h * room().size);
  }
  applyEdit();
}
function draw() {
  stopRain();
  $("pause")?.remove();
  if (state.destination != null) return drawTour();
  let scrollTabs = document.querySelector("nav")?.scrollLeft || 0;
  let scrollMenu = document.querySelector("aside")?.scrollLeft || 0;
  save();
  let h = room(),
    o = h.stuff[sel],
    dressing = tab === 3;
  app.innerHTML =
    "<main><header>" +
    btn("⌂ " + rooms[state.room], "visit()") +
    btn(exterior.night ? "🌙" : exterior.cold ? "❄️" : "☀️", "weather()") +
    btn("🌎 Mundo", "globeMenu()", true) +
    btn(esc(state.name), "profiles()") +
    btn("💧 📖 " + (state.points || 0) + " pts", "habits()") +
    btn("⛶", "full()") +
    '</header><section id="scene" style="background-color:color-mix(in srgb,' +
    colors[h.wall] +
    ' 43%,white)"><div id="floor" style="background-color:' +
    colors[h.floor] +
    '"></div><div id="window"></div>' +
    h.stuff
      .map(({ n, x, y, c, d, on, h: size }, i) => {
        let me = n === "Eu";
        if (dressing && !me) return "";
        return `<div ${me ? "data-hero" : ""} class="item ${livingClass(h.stuff[i])} ${i === sel ? "chosen" : ""}" data-i="${i}" style="left:${dressing ? 50 : x}%;top:${dressing ? 99 : y}%;height:${dressing ? 98 : size * h.size}%;z-index:${i === sel ? 5 : me ? 3 : n === "Tapete" || seriesMap[n]?.[0] === 9 ? 0 : edible(n) ? 4 : 2}">${me ? styled() : lists[2].includes(n) ? dollInRoom(h.stuff[i]) : pets.includes(n) ? pet(n, colors[c]) : renderPiece(h.stuff[i])}</div>`;
      })
      .join("") +
    '</section><div id="tools"></div><aside>' +
    menu() +
    "</aside><nav>" +
    groups
      .map((x, i) => btn(navLabel(x, i), "change(" + i + ")", tab === i))
      .join("") +
    '</nav><button id="allItems" onclick="directory()">☰ Tudo</button></main>';
  if (o && !dressing)
    $("tools").innerHTML =
      '<footer style="bottom:calc(clamp(90px,17vh,158px) + 68px);position:fixed">' +
      (o.n === "Eu"
        ? btn("Trocar roupa", "change(3)")
        : (lists[0].includes(o.n)
            ? btn("Modelo", "swapModel()") + btn("Tamanho", "sizeMenu()")
            : "") +
          (lists[2].includes(o.n) ? btn("Nome e estilo", "dollEditor()") : "") +
          outsideAction(o) +
          interact(o) +
          (treats.includes(o.n) ? "" : btn("Cor", "palette(2)")) +
          btn("−", "edit(-5)") +
          btn("+", "edit(5)") +
          (vehicles.includes(o.n)
            ? btn(
                "Adesivo",
                "let car=room().stuff[sel];car.d=(car.d+1)%3;draw()",
              )
            : pets.includes(o.n)
              ? btn("♥ Carinho", "petHop(document.querySelector('.chosen'))")
              : btn("Guardar", "edit(0)"))) +
      btn("✓", "sel=-1;draw()") +
      "</footer>";
  let strip = document.querySelector("nav");
  strip.scrollLeft = scrollTabs;
  const active = strip.children[tab];
  if (
    active.offsetLeft - strip.offsetLeft < strip.scrollLeft ||
    active.offsetLeft - strip.offsetLeft + active.offsetWidth >
      strip.scrollLeft + strip.clientWidth
  )
    strip.scrollLeft =
      active.offsetLeft -
      strip.offsetLeft -
      (strip.clientWidth - active.offsetWidth) / 2;
  let scene = $("scene");
  if (dressing) {
    studio(scene);
    return;
  }
  decorate(h);
  interior(h);
  dressRoom(h);
  applyWeather(scene, state.room);
  skyMotion(state.room);
  if (exterior.effect === 1) startRain(scene, state.room === 6);
  if (state.playing) scene.closest("main").classList.add("playing");
  scene.insertAdjacentHTML(
    "beforeend",
    '<button class="sayBye" onclick="sayBye()">👋 Tchau</button>' +
      '<button class="playmode" onclick="state.playing=!state.playing;sel=-1;draw()">' +
      (state.playing ? "✎ Decorar" : "▷ Brincar") +
      "</button>",
  );

  document.querySelector("aside").scrollLeft = scrollMenu;
  if (!dressing) {
    scene.style.width = (h.size > 1 ? 80 : h.size === 1 ? 92 : 100) + "%";
    scene.style.alignSelf = "center";
    scene.style.borderRadius = "18px";
    scene.style.border = "4px solid white";
  }
  scene.onpointerdown = (ev) => {
    if (
      dressing ||
      ev.target.closest(".sayBye,.playmode,.passage,.facade,.lesson")
    )
      return;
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
    el.onpointercancel = () => {
      sel = -1;
      draw();
    };
    el.onpointerup = () => {
      if (moved && edible(obj.n)) {
        const hero = scene.querySelector("[data-hero]").getBoundingClientRect();
        const fruit = el.getBoundingClientRect();
        if (
          Math.abs(fruit.left + fruit.width / 2 - hero.left - hero.width / 2) <
            hero.width * 0.35 &&
          Math.abs(
            fruit.top + fruit.height / 2 - hero.top - hero.height * 0.3,
          ) <
            hero.height * 0.16
        ) {
          eat();
          return;
        }
      }
      if (state.playing) {
        if (!moved && obj.n === "Armário") return change(3);
        if (!moved && library.includes(obj.n)) {
          habits();
          return;
        }
        if (!moved && powers.includes(obj.n)) flipPower(obj);
        if (!moved && vehicles.includes(obj.n)) sfx(1);
        if (!moved && playAction(obj.n)) {
          bounce(el);
          sel = -1;
          return;
        }
        if (!moved && pets.includes(obj.n)) {
          petHop(el);
          sel = -1;
          return;
        }
        sel = -1;
      }
      applyEdit();
    };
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
  let [a] = (h.finish ??= [0, 0, 0]),
    win = $("window");
  if (a === 1)
    win.style.cssText =
      "border-radius:50%;width:auto;aspect-ratio:1;left:50%;transform:translateX(-50%)";
  if (a === 2) win.style.cssText = "width:56%;left:22%;border-radius:12px";
  win.style.background =
    "linear-gradient(90deg, transparent 48%,ivory 48% 52%,transparent 52%)," +
    scenery[h.view || 0];
  if (a === 3) win.innerHTML = "<i></i><i></i>";
  if (a === 4) win.hidden = true;
}
