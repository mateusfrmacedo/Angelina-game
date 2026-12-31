const stops = [
  [
    "Manaus",
    "A pista de Samba",
    "Na rede mágica, Pilar acha um recorte de jornal. O pesquisador da foto se parece com o pai dela! Samba, seu gato, sumiu. Pilar e Breno entram na rede atrás dele e vão parar num barco cheio de redes.",
    "Samba deixou três pegadas no meu diário. Toque nas três para descobrir por onde ele passou.",
    "🐾 🍃 🐞 🐾 🌼 🐾 🪶 🐚",
    "🐾",
    "Pegadas",
    "No barco, Maiara mostra a Pilar onde as águas escuras do rio Negro encontram as águas barrentas do Solimões. Dali em diante, o rio se chama Amazonas.",
  ],
  [
    "Santarém",
    "Dois rios, uma canoa",
    "A viagem leva a turma a Santarém. Com Bira, os amigos exploram o Tapajós. Fiquei imaginando como seria ver do alto o encontro desse rio com o Amazonas.",
    "Vou refazer a viagem. Toque nos rios na ordem das pistas. Primeiro o de água escura, depois o que nasce do encontro com o Solimões e, por fim, o de Santarém.",
    "Tapajós Negro Amazonas",
    "Negro Amazonas Tapajós",
    "Canoa",
    "O rio Tapajós deságua no Amazonas em Santarém, no Pará. Na minha página, desenhei uma canoa bem pequena entre os dois.",
  ],
  [
    "Alter do Chão",
    "Asas na floresta",
    "Na floresta alagada, Bira conduz a canoa entre os galhos. Maiara abre um cupuaçu para repartir. Quando borboletas azuis aparecem, Samba tenta brincar com elas e quase cai na água!",
    "As borboletas esconderam meus desenhos. Vire duas folhas de cada vez e encontre os três pares.",
    "🦋 🌿 🌰 🦋 🌿 🌰",
    "",
    "Borboleta",
    "O cupuaçu tem casca marrom e polpa clara. Dá para fazer suco, sorvete e até recheio de bombom. Eu desenhei uma borboleta para lembrar desse passeio.",
  ],
  [
    "Belém",
    "O mistério das fotos",
    "Pilar finalmente conversa com o professor Roberto. Breno compara as fotos com uma lupa. O professor e o pai dela têm o mesmo primeiro nome, mas sobrenomes diferentes. Pilar fica triste e recebe um abraço do professor. Mais tarde, a turma visita o mercado Ver-o-Peso.",
    "Vou preparar uma cesta para os amigos. Encontre no mercado, nesta ordem, uma banana, um peixe e um coco.",
    "🐟 🍌 🍍 🧺 🥥 🥭",
    "🍌 🐟 🥥",
    "Cesta",
    "No Ver-o-Peso, em Belém, a turma conhece peixes como o tambaqui e o tucunaré. Maiara também entrega a Bira um muiraquitã, um amuleto de pedra verde.",
  ],
  [
    "Salinópolis",
    "Uma carta do mar",
    "Na praia, Maiara sente saudade da água doce. Pilar já sonha com outras viagens. É hora de voltar pela rede mágica. Em casa, a mãe de Pilar apresenta Bernardo, que ajuda a levar Samba ao veterinário.",
    "Quero mandar uma carta para Pilar. Escolha uma lembrança da viagem e escreva ou marque um recado.",
    "",
    "",
    "Concha",
    "Pilar ainda quer encontrar seu pai. Eu voltei com amigos, uma coleção de lembranças e uma pergunta para a próxima página. Para onde vamos agora?",
  ],
];
const trip = (state.trip ??= { step: 0, notes: [], seals: [] });
let page = 0,
  hits = [],
  cards = [],
  last = -1,
  blocked = false;
const icons = ["🐾", "🛶", "🦋", "🧺", "🐚"];
const heading = () => "<strong>Diário de " + esc(state.name) + "</strong>";
function spread(content, active) {
  book.className = "travel";
  book.innerHTML =
    '<div class="binding">' +
    heading() +
    ["Mapa", "História", "Álbum", "Casa", "Níveis"]
      .map((name, i) =>
        btn(
          name,
          ["journal()", "chapter()", "album()", "houseTasks()", "levels()"][i],
          active === i,
        ),
      )
      .join("") +
    btn("✕", "book.close()") +
    "</div>" +
    content;
  if (!book.open) book.showModal();
  book.scrollTop = 0;
}
book.addEventListener("close", () => {
  if (!book.open) book.className = "";
});
function journal() {
  const pins = [
    [19, 60],
    [49, 47],
    [43, 76],
    [78, 51],
    [90, 28],
  ];
  spread(
    `<div class="atlas"><svg viewBox="0 0 900 500" aria-hidden="true">
 <defs>
 <filter id="wash"><feTurbulence type="fractalNoise" baseFrequency=".025" numOctaves="4" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="10"/></filter>
 <pattern id="leaves" width="78" height="65" patternUnits="userSpaceOnUse"><path fill="#247152" opacity=".14" d="M10 35Q8 12 30 11Q28 32 10 35M44 52Q45 31 65 31Q65 52 44 52"/></pattern>
 </defs>
 <g filter="url(#wash)"><path fill="#9ed6d6" d="M0 0H900V500H0Z"/>
 <path fill="#c1db96" stroke="#739758" stroke-width="4" d="M0 0H568Q620 95 655 110L632 147L576 208L638 193L688 153L735 161L715 209L671 217L710 240L790 157L900 176V500H0Z"/>
 <path fill="url(#leaves)" d="M0 0H565L650 110L561 220L728 245L820 168L900 180V500H0Z"/>
 <g fill="none" stroke-linecap="round"><path stroke="#345f76" stroke-width="17" d="M-10 176Q48 182 85 253T179 309"/>
 <path stroke="#d39a52" stroke-width="17" d="M-10 348Q56 303 94 318T177 310C239 284 262 342 325 287S400 289 442 245S546 264 584 211L652 127"/>
 <path stroke="#4c9eb1" stroke-width="13" d="M336 510Q384 453 366 398T413 311L442 248M572 500Q615 389 575 340T545 234M735 506L713 387L700 263L782 177"/>
 <path stroke="#fff7c7" stroke-width="5" stroke-dasharray="5 10" d="M172 295 Q297 221 441 231 L385 380 Q510 263 702 255L810 140"/></g></g>
 <g fill="#285c48" font-family="Georgia" font-style="italic" font-size="21"><text x="50" y="409">Amazonas</text><text x="574" y="417">Pará</text><text x="716" y="62">Atlântico</text><text x="244" y="278" transform="rotate(-12 244 278)">Rio Amazonas</text><text x="44" y="180">Rio Negro</text><text x="437" y="350">Tapajós</text></g>
 <g transform="translate(829 398)" fill="#764936"><text y="-38" text-anchor="middle" font-size="20">N</text><path d="M0 -35L9 -9L35 0L9 9L0 35L-9 9L-35 0L-9 -9Z"/><path fill="#fff1ad" d="M0 -34V0L-9 -9M34 0H0L9 -9M0 34V0L9 9M-34 0H0L-9 9"/></g></svg>
 <div class="maptitle">Amazônia<br><small>Meu roteiro • ${trip.step}/5</small></div>
 ${pins.map(([x, y], i) => `<button class="pin ${trip.step === i ? "next" : ""}" style="left:${x}%;top:${y}%" onclick="chapter(${i})" ${i > trip.step ? "disabled" : ""}>${i < trip.step ? "✓" : i + 1}<span>${stops[i][0]}</span></button>`).join("")}
 </div><div class="under">${trip.step < 5 ? btn("Explorar " + stops[trip.step][0] + " →", "chapter()", true) : btn("Ver minhas lembranças", "album()", true)}<small>Mapa ilustrado, sem escala</small>${btn("Brincar em casa", "book.close()")}</div>`,
    0,
  );
}
function chapter(i = Math.min(trip.step, 4)) {
  page = i;
  hits = [];
  cards = stops[i][4].split(" ");
  last = -1;
  blocked = false;
  for (let j = cards.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [cards[j], cards[k]] = [cards[k], cards[j]];
  }
  if (trip.pending?.page === i) {
    cards = trip.pending.cards.slice();
    hits = trip.pending.hits.slice();
  }
  let [place, title, tale] = stops[i];
  spread(
    `<div class="pages"><article><small>${i + 1} de 5 · ${place}</small><h2>${title}</h2>${postcard(i)}<p>${tale}</p><small>Reconto de <i>Diário de Pilar na Amazônia</i>, de Flávia Lins e Silva</small><div class="turn">${i ? btn("‹ Anterior", "chapter(" + (i - 1) + ")") : ""}${i < trip.step && i < 4 ? btn("Próxima ›", "chapter(" + (i + 1) + ")") : ""}</div></article><article id="quest"></article></div>`,
    1,
  );
  if (i < trip.step) reward();
  else {
    challenge();
    for (let j of hits) {
      const el = document.querySelectorAll(".cards button")[j];
      el.disabled = true;
      el.textContent = cards[j];
    }
    if (hits.length) $("hint").textContent = "Continue de onde parou";
  }
}
function challenge() {
  let i = page;
  $("quest").innerHTML =
    "<h3>Minha aventura</h3><p>" +
    stops[i][3] +
    "</p>" +
    (i === 4
      ? noteForm() + btn("Guardar a carta", "finishTrip()", true)
      : '<div class="cards">' +
        cards
          .map((v, j) => btn(i === 2 ? "🌿" : v, "playCard(" + j + ",this)"))
          .join("") +
        '</div><div id="hint" aria-live="polite">Toque para começar</div>');
}
function playCard(j, el) {
  if (blocked || hits.includes(j) || j === last) return;
  const v = cards[j],
    hint = $("hint"),
    i = page;
  if (i === 2) {
    el.textContent = v;
    pop();
    if (last < 0) {
      last = j;
      return;
    }
    let other = document.querySelectorAll(".cards button")[last];
    if (cards[last] !== v) {
      blocked = true;
      hint.textContent = "Tente outro par";
      setTimeout(() => {
        if (!el.isConnected) return;
        other.textContent = el.textContent = "🌿";
        blocked = false;
        last = -1;
      }, 850);
      return;
    }
    hits.push(last);
    other.disabled = true;
    last = -1;
  } else if (v !== (i === 0 ? "🐾" : stops[i][5].split(" ")[hits.length])) {
    hint.textContent =
      i === 1
        ? [
            "Procure o rio Negro.",
            "Agora procure o Amazonas.",
            "Falta o Tapajós.",
          ][hits.length]
        : i === 0
          ? "Siga as marcas das patinhas."
          : "Procure " + stops[i][5].split(" ")[hits.length];
    pop(180);
    return;
  }
  hits.push(j);
  if (page === trip.step) {
    trip.pending = { page, cards, hits };
    save();
  }
  el.disabled = true;
  pop(610);
  hint.textContent =
    i === 2
      ? hits.length / 2 + " de 3 pares"
      : hits.map((n) => cards[n]).join(" → ");
  if (hits.length === (i === 2 ? 6 : 3)) finishTrip();
}
function noteForm() {
  return `<textarea id="message" maxlength="180" placeholder="Escreva aqui…" oninput="trip.notes[page]=this.value;save()">${esc(trip.notes[page] || "")}</textarea><div class="seals">${icons.map((ic, j) => btn(ic, "stamp(" + j + ",this)", trip.seals[page] === j)).join("")}</div>`;
}
function stamp(j, el) {
  trip.seals[page] = j;
  save();
  el.parentElement
    .querySelectorAll("button")
    .forEach((b) => b.classList.toggle("on", b === el));
  pop();
}
function finishTrip() {
  if (page === 4 && trip.seals[4] == null && !trip.notes[4]?.trim()) {
    $("message").placeholder = "Escolha um adesivo ou escreva um recado";
    $("message").focus();
    return;
  }
  if (trip.step === page) {
    delete trip.pending;
    trip.step++;
    save();
    pop(920);
  }
  reward();
}
function reward() {
  $("quest").innerHTML =
    '<div class="scrap">' +
    icons[page] +
    " " +
    stops[page][6] +
    " · 20 pontos" +
    "</div><p>" +
    stops[page][7] +
    "</p>" +
    noteForm() +
    btn(
      page === 4 ? "Meu álbum" : "Seguir viagem →",
      page === 4 ? "album()" : "chapter(" + (page + 1) + ")",
      true,
    ) +
    btn("Repetir", "challenge();hits=[];last=-1;blocked=false");
}
function album() {
  spread(
    '<div class="souvenirs"><h2>Minhas lembranças • ' +
      trip.step +
      "/5</h2><div>Selos das trilhas " +
      trophies.slice(0, Math.floor(trail.level / 5)).join(" ") +
      btn("Níveis", "levels()") +
      "</div><p>Toque em uma lembrança para reler e escrever.</p>" +
      stops
        .map(([place], i) =>
          i < trip.step
            ? `<button onclick="chapter(${i})"><b>${icons[i]}</b>${place}<p>${esc(trip.notes[i] || "")} ${icons[trip.seals[i]] || ""}</p></button>`
            : "<span>🔒 " + place + "</span>",
        )
        .join("") +
      "</div>",
    2,
  );
}
function postcard(i) {
  const bank =
    '<path fill="#709653" d="M0 48Q16 26 36 38Q54 11 82 43Q110 28 119 40Q143 18 163 42Q182 22 203 38Q235 18 260 45V60H0Z"/>';
  const boat =
    '<path d="M61 61Q120 70 192 55L169 75H80Z" fill="#cd6b3b" stroke="#764127" stroke-width="2"/><path d="M105 43L148 81" stroke="#6a462a" stroke-width="5" stroke-linecap="round"/>';
  const scenes = [
    '<path fill="#425974" d="M0 51L0 95H235Q151 87 176 73L82 65L118 58Z"/><path fill="#e3ae68" d="M260 95H235Q151 87 176 73L82 65L118 58L0 51H260Z"/>' +
      boat,
    boat +
      '<g fill="#f4d668"><path d="M157 51V15L189 51Z"/><path d="M151 51V20L127 51Z"/></g>',
    '<path d="M16 81L27 28L8 5M26 33L55 0M219 72L215 20L193 0" stroke="#755334" stroke-width="10" fill="none"/>' +
      [68, 130, 183]
        .map(
          (x, j) =>
            '<g transform="translate(' +
            x +
            " " +
            [38, 22, 57][j] +
            ') rotate(-16)" fill="#209bcd" stroke="#19426a" stroke-width="2"><path d="M0 0C-32 -33 -28 4 -12 2C-24 19 -5 20 0 3C10 23 22 15 12 2C29 -2 27 -30 0 0Z"/><path d="M0 6V-6L5 -12M0 -6L-5 -12"/></g>',
        )
        .join(""),
    [10, 93, 176]
      .map(
        (x, j) =>
          '<g transform="translate(' +
          x +
          ' 16)"><path fill="#f9dda3" d="M4 30H69V65H4Z"/><path fill="' +
          ["#c75744", "#378a86", "#dc9242"][j] +
          '" d="M-3 31L8 9H64L75 31Z"/><path fill="#754334" d="M10 34H63V56H10Z"/><circle cx="22" cy="51" r="7" fill="#f6d951"/><circle cx="35" cy="51" r="7" fill="#f99739"/><circle cx="49" cy="51" r="7" fill="#85ac44"/></g>',
      )
      .join(""),
    '<path fill="#f3cd84" d="M0 59Q112 99 260 66V95H0Z"/><path d="M37 84Q55 52 48 28" stroke="#794b31" stroke-width="7" fill="none"/><path d="M48 28Q17 1 4 35Q22 24 48 28Q2 36 24 61Q25 37 48 28Q78 32 81 55Q96 22 48 28Q69 9 89 20Q66 -5 48 28" fill="#457945"/>',
  ];
  return `<svg class="postcard" viewBox="0 0 260 95" aria-hidden="true"><rect width="260" height="95" fill="#b9ddd9"/><circle cx="190" cy="29" r="21" fill="#ffdb80"/>${i === 4 ? "" : bank}<path d="M0 49H260V95H0Z" fill="#6cb9be"/>${scenes[i]}<path stroke="white" opacity=".7" stroke-width="2" d="M8 68h24m142 15h34m-118 4h20m103-24h27"/></svg>`;
}
