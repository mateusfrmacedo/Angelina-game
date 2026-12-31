const trail = (trip.trail ??= { level: 0 });
if (!trip.paid) {
  state.points = (state.points || 0) + trip.step * 20;
  trip.paid = true;
  if (state.started) save();
}
const missions = [
  [
    "Na trilha",
    "🐾",
    "🌿 🍂 🌱 🍃",
    "SAMBA",
    "Quem deixou pegadas no diário?",
    "Samba",
    "Bira",
    "Maiara",
  ],
  [
    "Na canoa",
    "🛶",
    "🐟 🐠 🐡 🐬",
    "CANOA",
    "Em qual rio os amigos navegam com Bira?",
    "Tapajós",
    "Nilo",
    "Tietê",
  ],
  [
    "Nas copas",
    "🦋",
    "🐞 🐝 🪲 🪰",
    "CUPUAÇU",
    "Qual fruta Maiara reparte com os amigos?",
    "Cupuaçu",
    "Melancia",
    "Banana",
  ],
  [
    "No litoral",
    "🐚",
    "🪸 🐡 🐠 🦀",
    "SALINÓPOLIS",
    "Do que Maiara sente saudade na praia?",
    "Água doce",
    "Neve",
    "Fogão",
  ],
];
const types = [
  "Olho vivo",
  "Pares secretos",
  "Letras soltas",
  "Eco da mata",
  "Enigma do livro",
];
const trophies = ["🌿", "🛶", "🦋", "🐚"];
function shuffle(a) {
  for (let j = a.length - 1; j > 0; j--) {
    let k = Math.floor(Math.random() * (j + 1));
    [a[k], a[j]] = [a[j], a[k]];
  }
  return a;
}
function levels() {
  spread(
    '<div class="trails"><h2>Trilhas de ' +
      esc(state.name) +
      "</h2><b>" +
      trail.level +
      " de 20 níveis · " +
      state.points +
      " pontos</b>" +
      missions
        .map(
          ([title], i) =>
            '<div class="row"><strong>' +
            trophies[i] +
            " " +
            title +
            "</strong>" +
            types
              .map((t, j) => {
                const n = i * 5 + j;
                return (
                  "<button " +
                  (n > trail.level
                    ? "disabled"
                    : 'onclick="runLevel(' + n + ')"') +
                  ' class="' +
                  (n === trail.level ? "on" : "") +
                  '">' +
                  (n < trail.level ? "✓ " : n > trail.level ? "🔒 " : "") +
                  (n + 1) +
                  "</button>"
                );
              })
              .join("") +
            "</div>",
        )
        .join("") +
      "<p>Complete cada trilha para ganhar um selo no álbum.</p>" +
      btn("Meu álbum", "album()") +
      btn("Pontos do dia", "habits()") +
      "</div>",
    4,
  );
}
let round,
  firstCard = -1,
  busy = false;
function runLevel(n) {
  if (n > trail.level || n >= 20) return;
  const stage = Math.floor(n / 5),
    type = n % 5,
    m = missions[stage],
    pool = m[2].split(" "),
    sym = [m[1], ...pool, "🌺", "🍃", "🌙"];
  firstCard = -1;
  busy = false;
  if (n === trail.level && trail.active?.n === n) round = trail.active;
  else {
    let deck = [],
      answer = [],
      hint = "";
    if (type === 0) {
      hint = "Encontre " + (stage + 3) + " vezes esta figura " + m[1];
      answer = Array(stage + 3).fill(m[1]);
      deck = shuffle(
        answer.concat(
          Array.from({ length: 9 + stage * 4 }, (_, j) => pool[j % 4]),
        ),
      );
    } else if (type === 1) {
      hint = "Vire duas cartas e forme todos os pares.";
      const set = sym.slice(0, 3 + stage);
      deck = shuffle([...set, ...set]);
      answer = deck;
    } else if (type === 2) {
      hint = "Monte a palavra " + m[3];
      answer = Array.from(m[3]);
      deck = shuffle([...answer]);
    } else if (type === 3) {
      hint =
        "Memorize os desenhos. Depois toque em “Esconder” e repita a ordem.";
      deck = shuffle(sym.slice(0, 5 + stage));
      answer = shuffle([...deck]).slice(0, stage + 3);
    } else {
      hint = m[4];
      deck = shuffle(m.slice(5));
      answer = [m[5]];
    }
    round = { n, deck, answer, hint, picked: [], hidden: false };
    if (n === trail.level) {
      trail.active = round;
      save();
    }
  }
  renderRound();
}
function renderRound() {
  const { n, deck, answer, hint, picked, hidden } = round,
    t = n % 5;
  let cue = t === 3 && !hidden;
  spread(
    '<div class="trails"><small>Nível ' +
      (n + 1) +
      " · " +
      (n < trail.level
        ? "Treino"
        : "+" + (10 + 5 * Math.floor(n / 5)) + " pontos") +
      "</small><h2>" +
      types[t] +
      "</h2><p>" +
      (t === 3 && hidden ? "Repita a ordem dos desenhos." : hint) +
      '</p><div id="progress">' +
      (cue
        ? answer.join(" ")
        : t === 1
          ? picked.length / 2 + " pares"
          : picked.map((k) => deck[k]).join(" ") +
            " ・ " +
            picked.length +
            "/" +
            answer.length) +
      "</div>" +
      (cue
        ? btn("Esconder", "round.hidden=true;save();renderRound()", true)
        : '<div class="board" style="--cols:' +
          (t === 4 ? 1 : deck.length > 16 ? 6 : deck.length > 9 ? 4 : 3) +
          '">' +
          deck
            .map(
              (v, i) =>
                "<button " +
                (picked.includes(i)
                  ? "disabled"
                  : 'onclick="playLevel(' + i + ',this)"') +
                ">" +
                (t === 1 && !picked.includes(i) ? "❓" : v) +
                "</button>",
            )
            .join("") +
          "</div>") +
      '<div id="feedback" role="status"></div>' +
      btn("‹ Níveis", "levels()") +
      (t === 3 && hidden
        ? btn("Ver de novo", "round.hidden=false;renderRound()")
        : "") +
      "</div>",
    4,
  );
}
function playLevel(i, el) {
  const { n, deck, answer, picked } = round;
  if (busy || picked.includes(i) || i === firstCard) return;
  if (n % 5 === 1) {
    el.textContent = deck[i];
    if (firstCard < 0) {
      firstCard = i;
      pop();
      return;
    }
    if (deck[firstCard] !== deck[i]) {
      busy = true;
      pop(200);
      $("feedback").textContent = "Tente outro par!";
      setTimeout(() => {
        if (el.isConnected) {
          busy = false;
          firstCard = -1;
          renderRound();
        }
      }, 800);
      return;
    }
    picked.push(firstCard);
    firstCard = -1;
  } else if (deck[i] !== answer[picked.length]) {
    pop(180);
    $("feedback").textContent = "Quase! Tente outra opção.";
    return;
  }
  picked.push(i);
  pop(670);
  if (picked.length < answer.length) {
    save();
    renderRound();
    return;
  }
  const pts = n === trail.level ? 10 + 5 * Math.floor(n / 5) : 0;
  if (pts) {
    state.points += pts;
    trail.level++;
    delete trail.active;
    draw();
  }
  spread(
    '<div class="trails"><h2>✨ ' +
      (pts ? "+" + pts + " pontos!" : "Treino completo!") +
      "</h2><p>" +
      (n % 5 === 4
        ? "Selo da trilha " + trophies[Math.floor(n / 5)] + " no álbum!"
        : "Você conseguiu!") +
      "</p>" +
      btn("Níveis", "levels()") +
      (n < 19
        ? btn("Próximo nível", "runLevel(" + (n + 1) + ")", true)
        : btn("Meu álbum", "album()", true)) +
      "</div>",
    4,
  );
}
