const swatches = [
  "#924ed9",
  "#fa84af",
  "#44c5ad",
  "#ffcd4d",
  "#5695dd",
  "#ed644b",
  "#fff2db",
  "#563557",
  "#224681",
  "#99d75e",
  "#c62759",
  "#553828",
];
const both = (x) =>
  x + '<g transform="translate(100 0) scale(-1 1)">' + x + "</g>";
const line = (d, c = "#fff9", size = 0.8) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${size}"/>`;
const bow = (x, y, c, size = 1) =>
  `<g transform="translate(${x} ${y}) scale(${size})">${p("M0 0Q-14 -11 -13 -3Q-16 12 0 3Q17 11 13 -4Q14 -10 0 0", c) + line("M-9 -2L0 2L9 -2") + e(0, 1, 3, 4, c)}</g>`;
const heartShape = "M50 125C25 106 47 103 50 113C54 103 74 106 50 125Z";
function styled(model = state, view = "-13 -23 126 280", id = "live") {
  const { look, ink, print } = model,
    [t, b, g, s, , ear = 0, hair = 0, hat = 0] = look;
  const url = (n) => "url(#" + id + n + ")",
    cloth = url("cloth"),
    lower = url("lower"),
    skin = url("skin"),
    brown = url("brown"),
    cap = url("cap"),
    sole = url("shoe"),
    gem = url("gem");
  const gradient = (n, c) =>
    `<linearGradient id="${id + n}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  let defs =
    gradient(
      "cloth",
      ink[0] ||
        ["#284781", "#ef6499", "#55bda9", "#8950ca", "#e76947", "#bd559b"][t],
    ) +
    gradient(
      "lower",
      ink[1] ||
        [
          "#ffe4ee",
          "#4f80b4",
          "#d56da1",
          "#706396",
          "#527da5",
          "#504878",
          "#9978d7",
        ][b],
    ) +
    gradient(
      "shoe",
      ink[3] ||
        ["#ad72eb", "#ff8fac", "#ba683b", "#6199dd", "#dc679d", "#83583a"][s],
    ) +
    gradient("cap", ink[7] || "#a865de") +
    gradient("gem", ink[5] || "#ffc552");
  const grad = (n, stops) =>
    `<linearGradient id="${id + n}">${stops.map((v, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${v}"/>`).join("")}</linearGradient>`;
  defs +=
    grad("skin", ["#cb7955", "#ffc39c", "#ffcfab", "#f6aa7c", "#bd6747"]) +
    grad("brown", ["#412119", "#75402b", "#ad6940", "#713a25", "#3f2016"]) +
    grad("fold", [
      "#370f4559",
      "#ffffff30",
      "#ffffff05",
      "#41173419",
      "#ffffff30",
      "#43112e50",
    ]);
  const star = p(
    "M8 1L10 6L16 7L12 11L13 16L8 13L3 16L4 11L0 7L6 6Z",
    "#ffdf75",
  );
  defs += `<pattern id="${id}motif" patternUnits="userSpaceOnUse" width="15" height="15" stroke="none">${[flower(7, 7, 0.58), "", r(0, 0, 16, 4, "#fff9", 0), "", e(5, 6, 2.1, 2.1, w), '<g transform="scale(.72)">' + star + "</g>"][print]}</pattern><pattern id="${id}bands" width="8" height="9" patternUnits="userSpaceOnUse" stroke="none">${r(0, 0, 9, 3, "#91d8d5", 0) + r(0, 5, 9, 2, "#ffaace", 0)}</pattern>`;
  const fabric = (d, c, pattern = "") =>
    p(d, c) +
    '<g stroke="none">' +
    (pattern ? p(d, url(pattern)) : "") +
    p(d, url("fold")) +
    "</g>";
  const hairColor = ink[6] || "#ec688c";
  let back = both(
    [
      p("M32 37Q14 60 21 79Q22 91 17 95Q32 91 33 83L46 64Z", brown),
      p("M22 35C-11 22 2 83 -10 93C21 98 19 63 22 35", brown) +
        line("M12 43Q12 79 1 89", "#e29f7166", 2) +
        bow(11, 41, hairColor, 0.63),
      e(19, 14, 17, 17, brown) +
        line("M5 14Q11 -4 27 6M10 18Q14 3 26 10", "#efa67566", 1.5) +
        bow(18, 27, hairColor, 0.75),
      [0, 1, 2, 3, 4, 5]
        .map(
          (j) =>
            `<g transform="translate(${10 + (j % 2) * 3} ${54 + j * 9}) rotate(${j % 2 ? 28 : -28})">${e(0, 0, 7 - j * 0.43, 9, brown)}</g>`,
        )
        .join("") + bow(11, 99, hairColor, 0.6),
      p(
        "M58 17Q9 -6 10 57Q12 93 2 125Q13 123 19 113L17 127Q53 123 53 79Z",
        brown,
      ) + line("M14 63Q18 103 10 115M21 66Q23 102 18 110", "#f4ae7866"),
      p(
        "M51 7Q12 0 10 46Q11 57 5 66C-3 78 9 81 3 93Q-4 110 20 121Q6 107 22 101Q54 111 51 47Z",
        brown,
      ) +
        line(
          "M12 56C-5 76 25 89 8 99M19 60C3 82 32 86 17 109",
          "#efa77677",
          1.6,
        ),
    ][hair],
  );
  if (hair === 1 || hair === 4 || hair === 5)
    back += both(
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<g transform="translate(${i * 1.6} 0)">${line(hair === 5 ? "M12 43C16 63 -1 59 8 81S-2 100 11 113" : hair === 4 ? "M14 37Q17 95 8 118" : "M11 48Q6 78 1 86", "#efaa6844", 0.55)}</g>`,
        )
        .join(""),
    );
  let legs = both(
    p(
      "M27 149Q25 167 29 188C28 205 34 222 33 239L45 239Q44 217 46 200L49 155Z",
      skin,
    ) + line("M32 193Q37 196 42 193", "#b966493d", 1.6),
  );
  let arms = both(
    p(
      "M37 92Q24 88 20 102L14 134L7 159C4 164 4 175 8 174Q10 180 13 174Q16 174 15 166Q19 170 18 165L17 160L26 137L35 110Z",
      skin,
    ) + line("M9 173L10 169M12 174L13 169", "#a7584477", 0.65),
  );
  let neck = p("M42 74L41 88L29 94L34 120H66L71 94L59 88L58 74Z", skin);
  const hem = b === 5 ? 168 : b === 3 ? 187 : 178;
  let pants =
    b === 1
      ? "M26 139H74L72 235H54L50 166L46 235H28Z"
      : b === 2 || b === 6
        ? "M27 138H73L85 179Q50 189 15 179Z"
        : `M26 139H74L76 ${hem}Q65 ${hem + 3} 53 ${hem}L50 161L47 ${hem}Q37 ${hem + 3} 24 ${hem}Z`;
  let bottom =
    fabric(pants, lower, b === 0 && !ink[1] ? "bands" : "") +
    both(line("M27 147Q34 153 40 145"));
  bottom +=
    b === 6 || b === 2
      ? both(
          line("M35 149L27 180M43 150L40 182", "#64204644", 2) +
            line("M37 149L30 180M45 150L42 182"),
        )
      : both(
          '<g stroke-dasharray="1.6 1.4">' +
            line(
              b === 1
                ? "M29 230H45M30 150L31 227"
                : `M26 ${hem - 3}h20M28 149L27 ${hem - 4}`,
            ) +
            "</g>",
        );
  if (b === 3)
    bottom += both(
      r(25, 157, 16, 17, lower, 2) +
        p("M25 157H41V162L33 165L25 162Z", lower) +
        e(33, 161, 1, 1, gold),
    );
  const gowns = [3, 5].includes(t);
  const bodice = [
    "M28 93L39 89Q52 108 67 103L69 92L72 94L71 117L76 143Q50 150 24 143L29 117Z",
    "M39 89Q50 103 61 89L76 94L84 113L72 118L69 112L75 144Q50 149 25 144L31 112L28 118L16 113L24 94Z",
    "M31 92L39 89Q50 110 61 89L69 92Q62 108 71 116L74 143Q50 150 26 143L29 116Q38 108 31 92",
    "M39 89Q50 103 61 89L76 94Q87 103 81 113L70 116L69 131Q78 147 85 182Q50 193 15 182Q22 147 31 131L30 116L19 113Q13 103 24 94Z",
    "M33 88H67Q80 90 81 107L92 155L80 158L70 125L76 145H24L30 125L20 158L8 155L19 107Q20 90 33 88Z",
    "M35 90Q50 104 65 90Q81 88 79 110L70 113L68 130Q83 144 91 179Q50 198 9 179Q17 144 32 130L30 113L21 110Q19 88 35 90",
  ][t];
  let top =
    fabric(bodice, cloth, "motif") +
    (print === 1
      ? p(heartShape, "#ff6689") + line("M42 114Q42 109 46 112")
      : "");
  if (t === 0)
    top += fabric(
      "M22 91L38 87Q53 105 74 100L76 112Q56 118 40 108L36 117Q24 113 17 102Z",
      cloth,
      "motif",
    );
  if (t === 4)
    top +=
      fabric("M26 91Q22 80 35 80L50 94L65 80Q78 80 74 91L50 105Z", cloth) +
      line("M44 102L43 116M56 102L57 116", w, 1.8) +
      line("M32 138L38 126H62L68 138Z");
  if (gowns)
    top +=
      r(30, 128, 40, 6, "#ffe395", 2) +
      bow(64, 131, gold, 0.87) +
      line("M17 179Q50 190 83 179", w, 1.6);
  if (t === 5)
    top +=
      fabric(
        "M31 134H69Q79 147 84 162Q50 174 16 162Q23 144 31 134Z",
        cloth,
        "motif",
      ) + line("M16 162Q50 174 84 162", w, 2);
  if (!gowns && b === 4)
    top +=
      fabric("M26 146L29 92L35 90L40 112H60L65 90L71 92L74 146Z", lower) +
      both(e(34, 111, 2, 2, gold)) +
      r(41, 117, 18, 16, lower) +
      flower(50, 125, 0.59);
  const boot = s === 2 || s === 5;
  let shoes = both(
    (boot || s === 3
      ? fabric("M29 " + (s === 2 ? 210 : 222) + "H47L46 244H29Z", sole) +
        r(28, s === 2 ? 209 : 221, 20, 5, s === 5 ? w : sole, 2)
      : "") +
      fabric(
        s === 4
          ? "M30 236Q40 249 46 236Q51 248 46 253H19Q16 244 30 236Z"
          : "M30 232Q34 235 46 233L48 248Q39 254 17 250Q15 243 22 241L28 239Z",
        sole,
      ) +
      p("M17 248Q31 251 48 248L47 254Q24 257 17 253Z", boot ? "#593126" : w) +
      (s === 4
        ? bow(32, 244, ink[3] || "#d34277", 0.45)
        : s === 1
          ? flower(33, 241, 0.68)
          : line("M29 236L37 238M27 239L35 241M25 242L33 244", w, 1.35)) +
      (s === 3 ? e(42, 241, 3, 3, w) : ""),
  );
  let head = '<image href="face.png" width="100" height="93"/>';
  if (ear)
    head += both(
      [
        null,
        e(17, 68, 3.2, 3.2, gem),
        '<g stroke="' +
          (ink[5] || gold) +
          '" stroke-width="1.9">' +
          e(17, 72, 4, 6, "none") +
          "</g>",
        e(17, 70, 5, 5, gem) + flower(17, 70, 0.43),
        '<g transform="translate(-3 25) scale(.4)">' +
          p(heartShape, gem) +
          "</g>",
        p("M17 66Q8 79 17 79Q26 79 17 66", gem),
      ][ear] + e(16, 67, 1, 1, "white"),
    );
  if (g) {
    let lens = g === 4 ? "#322438d9" : "#b2efff23",
      frame =
        ink[2] || [0, dark, "#d24390", "#644098", "#36293f", "#af255c"][g];
    head +=
      '<g transform="rotate(-4 50 51)" stroke="' +
      frame +
      '" stroke-width="1.85">' +
      both(
        (g === 1
          ? e(38.5, 51, 10, 10, lens)
          : g === 2
            ? e(38.5, 51, 10.5, 7, lens)
            : g === 5
              ? p("M26 41Q35 46 47 46Q53 59 38 60Q29 59 26 41Z", lens)
              : r(28, 43, 21, 16, lens, 4)) +
          line("M28 48L20 46M48 50L50 49", frame, 2) +
          line("M32 51L36 47M33 54L35 52", "white", 1),
      ) +
      "</g>";
  }
  if (hat)
    head +=
      hat === 3
        ? fabric("M12 35Q50 -30 88 35Q50 -14 12 35Z", cap) +
          flower(25, 19, 1.16)
        : hat === 5
          ? '<g transform="rotate(-23 28 10)">' +
            bow(28, 10, cap, 1.55) +
            "</g>"
          : fabric("M10 31Q13 -9 50 -8Q87 -9 90 31Z", cap) +
            line("M50 -6Q65 4 63 26M16 24Q50 17 84 24") +
            (hat === 1
              ? fabric("M11 30Q61 17 101 31Q74 45 11 30", cap) +
                flower(47, 11, 0.73)
              : hat === 2
                ? e(50, 32, 55, 10, cap) + flower(22, 26, 1.15)
                : r(9, 22, 82, 13, cap) + e(50, -10, 10, 10, cap));
  return `<svg viewBox="${view}" stroke="#55233799" stroke-width=".75" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${back + legs + arms + neck + (gowns ? "" : bottom) + top + shoes + head}</svg>`;
}
let zoomed = false;
const crops = [
  "8 79 84 79",
  "11 130 78 68",
  "14 27 72 49",
  "11 201 78 58",
  "10 79 80 78",
  "4 44 92 47",
  "-13 -10 126 135",
  "-11 -22 122 77",
];
function studio(scene) {
  scene.closest("main").classList.add("closet");
  let chosen = part === 4 ? state.print : state.look[part] || 0;
  let options = part === 8 ? state.looks : styles[part];
  let grid = options
    .map((name, i) => {
      let m =
        part === 8
          ? JSON.parse(name)
          : { look: [...state.look], ink: [...state.ink], print: state.print };
      if (part === 4) m.print = i;
      else if (part !== 8) {
        m.look[part] = i;
        if (chosen !== i) m.ink[part] = null;
        if (part === 1 && [3, 5].includes(m.look[0])) m.look[0] = 1;
      }
      let cut =
        part === 0 && [3, 5].includes(i)
          ? "0 83 100 110"
          : part === 1 && i === 1
            ? "10 130 80 108"
            : crops[part];
      return btn(
        "<span>" +
          styled(m, cut, "mini" + i) +
          "</span>" +
          (part === 8 ? "Look " + (i + 1) : name),
        part === 8 ? "favorite(" + i + ")" : "wear(" + i + ")",
        part !== 8 && chosen === i,
      );
    })
    .join("");
  const zoomView = [2, 5, 6, 7].includes(part)
    ? "0 -15 100 124"
    : part === 3
      ? "6 175 88 84"
      : part === 1
        ? "0 116 100 130"
        : "-5 66 110 130";
  scene.innerHTML =
    '<div class="mirror"><div class="doll">' +
    styled(state, zoomed ? zoomView : undefined) +
    "</div>" +
    btn(zoomed ? "Corpo inteiro" : "Ampliar", "zoomed=!zoomed;draw()") +
    '</div><div class="rack"><div class="sections">' +
    wardrobe
      .map((x, i) =>
        btn(i === 1 ? "Calça e saia" : x, "choosePart(" + i + ")", part === i),
      )
      .join("") +
    '</div><div class="pieces">' +
    grid +
    "</div>" +
    (part === 8
      ? btn("♥ Salvar este look", "favorite(-1);pop()", true)
      : part === 4
        ? ""
        : (part === 6 ? "<small>Cor dos laços</small>" : "") +
          '<div class="swatches">' +
          swatches
            .map(
              (c, i) =>
                '<button aria-label="Cor ' +
                (i + 1) +
                '" style="background:' +
                c +
                '" class="' +
                (state.ink[part] === c ? "active" : "") +
                '" onclick="tint(' +
                i +
                ')"></button>',
            )
            .join("") +
          "</div>") +
    "</div>";
}
function tint(i) {
  if ([2, 5, 7].includes(part) && !state.look[part]) state.look[part] = 1;
  if (part === 6 && ![1, 2, 3].includes(state.look[6])) state.look[6] = 1;
  if (part === 1 && [3, 5].includes(state.look[0])) state.look[0] = 1;
  state.ink[part] = swatches[i];
  pop();
  draw();
}
function choosePart(i) {
  part = i;
  if (i === 8) zoomed = false;
  draw();
}
