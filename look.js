// Os pontos seguem os lóbulos e a inclinação dos olhos no retrato quadrado.
const lobes = [
  [27.75, 66.05],
  [73.79, 63.04],
];
const frames = [
  "",
  "#855322",
  "#d44984",
  "#5442ab",
  "#302444",
  "#ac2154",
  "#009991",
  "#df3b71",
  "#a1692b",
];
const jewels = [
  "",
  "#fff4e5",
  "#efad40",
  "#ff72aa",
  "#d93267",
  "#4dcad9",
  "#f9c638",
  "#9761cb",
  "#5d9bed",
];
function sparkle(x, y, s) {
  return (
    '<g transform="translate(' +
    x +
    " " +
    y +
    ") scale(" +
    s +
    ')" stroke="none">' +
    p("M0 -1Q.05 0 1 0Q0 .04 0 1Q-.06 0 -1 0Q0 -.05 0 -1", "white") +
    "</g>"
  );
}
function earrings(kind, tint, id, preview = false) {
  if (!kind) return "";
  const color = tint || jewels[kind],
    metal = "url(#" + id + "gold)",
    gem = "url(#" + id + "bead)";
  const defs = `<defs><linearGradient id="${id}gold" x2=".85" y2="1"><stop stop-color="#995024"/><stop offset=".35" stop-color="#ffe697"/><stop offset=".55" stop-color="#fffac7"/><stop offset=".8" stop-color="#d48a2f"/><stop offset="1" stop-color="#9b582c"/></linearGradient><radialGradient id="${id}bead" cx=".35" cy=".24" r=".84"><stop stop-color="white"/><stop offset=".5" stop-color="${color}"/><stop offset=".84" stop-color="${color}"/><stop offset="1" stop-color="#844262"/></radialGradient></defs>`;
  const loop = (y = 0) =>
    e(0, y, 0.93, 0.93, metal) + e(-0.2, y - 0.25, 0.34, 0.34, w);
  const detail = [
    "",
    e(0, 0.08, 1.77, 1.77, gem),
    '<g stroke="' +
      color +
      '" stroke-width=".94">' +
      e(0, 3.04, 2.12, 3.1, "none") +
      "</g>" +
      line("M-1.78 1.8Q-2.42 5.1 -.6 5.95", "#fffbb8", 0.33) +
      loop(),
    [0, 72, 144, 216, 288]
      .map(
        (a) =>
          '<g transform="rotate(' +
          a +
          ')">' +
          e(0, -1.45, 1, 1.38, gem) +
          "</g>",
      )
      .join("") + loop(),
    p("M0 3.25C-6.4 -.6 -1.8 -3.5 0 -1.22C1.8 -3.5 6.4 -.6 0 3.25", gem),
    line("M0 0V3", "#f7cd66", 0.68) +
      p("M0 1.67C-8 10.2 8 10.2 0 1.67", gem) +
      loop(),
    p(
      "M0 -2.8L.9 -1L2.93 -.82L1.43 .68L1.8 2.71L0 1.77L-1.8 2.71L-1.43 .68L-2.93 -.82L-.9 -1Z",
      gem,
    ),
    bothWings(gem) + loop(),
    line("M0 0V3", "#ffdf81", 0.62) +
      p("M0 1.8L2.5 4.2L0 8L-2.5 4.2Z", gem) +
      line("M-2.4 4.2H2.4L0 7.9L-.75 4.2L0 2", "#fffd", 0.3) +
      loop(),
  ][kind];
  return (
    defs +
    lobes
      .map(
        ([x, y], i) =>
          '<g transform="translate(' +
          (preview ? (i ? 7 : -7) : x) +
          " " +
          (preview ? 0 : y) +
          ')" stroke="#78391f99" stroke-width=".22">' +
          detail +
          sparkle(-0.58, kind === 5 || kind === 8 ? 4 : -0.5, 0.83) +
          "</g>",
      )
      .join("")
  );
}
function bothWings(gem) {
  return [1, -1]
    .map(
      (k) =>
        '<g transform="scale(' +
        k +
        ' 1)">' +
        p("M0 0Q4 -5 3 -.7Q3 .35 1.8 .32Q3.3 3.5 .7 2Z", gem) +
        "</g>",
    )
    .join("");
}
function glasses(kind, tint, id) {
  if (!kind) return "";
  if (kind === 9) return wayfarer(tint || "#161523", id);
  const color = tint || frames[kind];
  const shape = [
    "",
    "M48.3 50.4C48.3 63.5 28.1 63.5 28.1 50.4S48.3 37.5 48.3 50.4Z",
    "M48.4 50C48.4 61.3 26.9 61.3 26.9 50C26.9 40.4 48.4 40.4 48.4 50Z",
    "M27 45Q27 42 31 42H44Q48 42 48 46L47.7 54Q47 59 43 59H32Q28 59 27.7 54Z",
    "M26.7 44Q37 41 46 45Q50 47 46 54C41 63 29 62 27.9 54Z",
    "M25.7 41Q33 43 41 43Q50 43 47.6 52C45 62 31 61 28.7 52Z",
    "M27 46L34 41H43L48 46L47 55L41 60H33L27 54Z",
    "M37.6 60.7C16 48 30 37 37.5 45.1C45.1 37 59 48 37.6 60.7Z",
    "M27.3 49C27.1 42 35 42 42 43C48 43.7 49 52 46 55Q38 62 31 60Q26 58 27.3 49Z",
  ][kind];
  const width = [0, 1.15, 1.38, 1.65, 1.35, 1.8, 1.3, 1.5, 1.05][kind];
  const defs = `<defs><linearGradient id="${id}frame" x2=".2" y2="1"><stop stop-color="${color}"/><stop offset=".32" stop-color="${color}"/><stop offset=".46" stop-color="#fff1ce"/><stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="${color}"/></linearGradient><linearGradient id="${id}lens" x2=".14" y2="1">${kind === 4 ? '<stop stop-color="#21183e"/><stop offset="1" stop-color="#9d5286" stop-opacity=".78"/>' : '<stop stop-color="#c8edff" stop-opacity=".24"/><stop offset=".55" stop-color="white" stop-opacity=".01"/><stop offset="1" stop-color="' + color + '" stop-opacity=".11"/>'}</linearGradient></defs>`;
  const frame = "url(#" + id + "frame)";
  let half =
    line("M28 48Q21 45 18.5 49", color, 1.35) +
    line("M28 47.5L21.4 46.7", "#fff9", 0.38) +
    '<g stroke="#56233288" stroke-width="' +
    (width + 0.48) +
    '">' +
    p(shape, "url(#" + id + "lens)") +
    '</g><g stroke="' +
    frame +
    '" stroke-width="' +
    width +
    '">' +
    p(shape) +
    "</g>" +
    line("M30.5 49L33.5 46M31.7 51L33.1 49.6", "#ffffffaa", 0.61) +
    e(28.1, 47, 0.73, 0.73, "#ffe898");
  if (kind === 5) half += sparkle(28.8, 44.7, 1.5);
  if (kind === 2) half += flower(28.5, 46, 0.22);
  return (
    defs +
    '<g transform="rotate(-4.3 49 50.5)" stroke-width=".24">' +
    line("M46.9 50Q50 47.8 53.1 50", color, 1.5) +
    line("M47 49.5Q50 47.6 53 49.5", "#fff9", 0.43) +
    (kind === 8 ? line("M45 44Q50 42 55 44", color, 1.1) : "") +
    both(half) +
    "</g>"
  );
}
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
    sole = url("shoe");
  const gradient = (n, c) =>
    `<linearGradient id="${id + n}"><stop stop-color="${c}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
  let defs =
    gradient(
      "cloth",
      ink[0] ||
        [
          "#284781",
          "#ef6499",
          "#55bda9",
          "#8950ca",
          "#e76947",
          "#bd559b",
          "#83a8d9",
          "#924abe",
          "#fa88ae",
          "#4a9691",
        ][t] ||
        "#9968c9",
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
        [
          "#ad72eb",
          "#ff8fac",
          "#ba683b",
          "#6199dd",
          "#dc679d",
          "#83583a",
          "#26cac6",
          "#e4855c",
          "#be73ca",
        ][s],
    ) +
    gradient("cap", ink[7] || "#a865de") +
    gradient("gem", ink[5] || "#ffc552");
  const grad = (n, stops) =>
    `<linearGradient id="${id + n}">${stops.map((v, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${v}"/>`).join("")}</linearGradient>`;
  defs +=
    grad(
      "skin",
      (model.avatar || state.avatar).original
        ? ["#a55539", "#da8965", "#ffc59c", "#f8b285", "#dc8864", "#9f4b33"]
        : Array(3).fill(complexions[(model.avatar || state.avatar).skin]),
    ) +
    grad("brown", mixHair(look[9])) +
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
  const clothSet = model.textiles ?? state.textiles;
  defs += [0, 1, 3].map((k) => clothPattern(model, k, id)).join("");
  const fabric = (d, c, pattern = "") => {
    const k = c === cloth ? 0 : c === lower ? 1 : c === sole ? 3 : -1;
    return (
      p(d, c) +
      '<g stroke="none">' +
      (clothSet[k]?.kind
        ? '<g opacity="' +
          (ink[k] ? 0.48 : 1) +
          '">' +
          p(d, url("weft" + k)) +
          "</g>"
        : pattern
          ? p(d, url(pattern))
          : "") +
      '<g opacity=".18">' +
      p(d, "url(#texture-linen)") +
      "</g>" +
      p(d, url("fold")) +
      "</g>"
    );
  };
  const hairColor = ink[6] || "#ec688c";
  let back = both(
    [
      p("M31 38Q17 62 26 78Q32 84 39 77L46 64Z", brown),
      p("M22 35C-11 22 2 83 -10 93C21 98 19 63 22 35", brown) +
        line("M12 43Q12 79 1 89", "#e29f7166", 2) +
        (state.noBows ? "" : bow(11, 41, hairColor, 0.63)),
      e(19, 14, 17, 17, brown) +
        line("M5 14Q11 -4 27 6M10 18Q14 3 26 10", "#efa67566", 1.5) +
        (state.noBows ? "" : bow(18, 27, hairColor, 0.75)),
      [0, 1, 2, 3, 4, 5]
        .map(
          (j) =>
            `<g transform="translate(${10 + (j % 2) * 3} ${54 + j * 9}) rotate(${j % 2 ? 28 : -28})">${e(0, 0, 7 - j * 0.43, 9, brown)}</g>`,
        )
        .join("") + (state.noBows ? "" : bow(11, 99, hairColor, 0.6)),
      p(
        "M58 17Q9 -6 10 57Q12 93 2 125Q13 123 19 113L17 127Q53 123 53 79Z",
        brown,
      ) + line("M14 63Q18 103 10 115M21 66Q23 102 18 110", "#f4ae7866"),
      p(
        "M51 7C21 5 9 24 10 46Q11 57 5 66C-3 78 9 81 3 93Q-4 110 20 121Q6 107 22 101Q54 111 51 47Z",
        brown,
      ) +
        line(
          "M16 52C-5 76 25 89 8 99M19 60C3 82 32 86 17 109",
          "#efa77655",
          0.85,
        ),
    ][hair],
  );
  if (hair === 1 || hair === 4 || hair === 5)
    back += both(
      [0, 1, 2, 3]
        .map(
          (i) =>
            `<g transform="translate(${i * 1.6} 0)">${line(hair === 5 ? "M35 12Q13 20 13 43C16 63 -1 59 8 81S-2 100 11 113" : hair === 4 ? "M14 37Q17 95 8 118" : "M11 48Q6 78 1 86", "#efaa6844", 0.55)}</g>`,
        )
        .join(""),
    );
  if (hair >= 12) back = hair <= 14 ? longHair(hair, look[9], id) : "";
  else if (hair >= 6) back = moreHair(hair, brown, hairColor);
  let legs = both(
    skinPiece(
      "M27 149Q25 167 29 188C28 205 34 222 33 239L45 239Q44 217 46 200L49 155Z",
      skin,
    ) + line("M32 193Q37 196 42 193", "#b966493d", 1.6),
  );
  const restingArm =
    skinPiece(
      "M37 92Q24 88 20 102L14 134L7 159C4 164 4 175 8 174Q10 180 13 174Q16 174 15 166Q19 170 18 165L17 160L26 137L35 110Z",
      skin,
    ) + line("M9 173L10 169M12 174L13 169", "#a7584477", 0.65);
  let arms =
    restingArm +
    '<g class="restingRight" transform="translate(100 0) scale(-1 1)">' +
    restingArm +
    (t === 4 ? fabric("M34 90Q20 90 19 107L8 155L20 158L30 125Z", cloth) : "") +
    "</g>" +
    waveArm(skin, t === 4 ? (d) => fabric(d, cloth) : null);
  let neck = skinPiece("M42 74L41 88L29 94L34 120H66L71 94L59 88L58 74Z", skin);
  if (t >= 10) {
    defs +=
      '<clipPath id="' +
      id +
      'sleeveLine"><path d="M-30 104H83L94 78H155V205H-30Z"/></clipPath>';
    arms = '<g clip-path="url(#' + id + 'sleeveLine)">' + arms + "</g>";
    neck = skinPiece(
      "M42 74H58C58 88 58 88 66 92V100H34V92C42 88 42 88 42 74Z",
      skin,
    );
  }
  if (!isDress(t) && b === 1) {
    legs = both(skinPiece("M32 231H46V241H32Z", skin));
  }
  const hem = b === 5 ? 168 : b === 3 ? 187 : 178;
  let pants =
    b === 1
      ? "M25 136H75L73 235H53L50 166L47 235H27Z"
      : b === 2 || b === 6
        ? "M27 136H73L85 179Q50 189 15 179Z"
        : `M26 136H74L76 ${hem}Q65 ${hem + 3} 53 ${hem}L50 161L47 ${hem}Q37 ${hem + 3} 24 ${hem}Z`;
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
  if (t >= 10 && t <= 13) {
    defs +=
      '<clipPath id="' +
      id +
      'waistLine"><path d="M29 137H71L75 152L100 172V260H0V172L25 152Z"/></clipPath>';
    bottom = '<g clip-path="url(#' + id + 'waistLine)">' + bottom + "</g>";
  }
  const gowns = isDress(t);
  const bodice = [
    "M28 93L39 89Q52 108 67 103L69 92L72 94L71 117L76 143Q50 150 24 143L29 117Z",
    "M39 89Q50 103 61 89L76 94L84 113L72 118L69 112L75 144Q50 149 25 144L31 112L28 118L16 113L24 94Z",
    "M31 92L39 89Q50 110 61 89L69 92Q62 108 71 116L74 143Q50 150 26 143L29 116Q38 108 31 92",
    "M39 89Q50 103 61 89L76 94Q87 103 81 113L70 116L69 131Q78 147 85 182Q50 193 15 182Q22 147 31 131L30 116L19 113Q13 103 24 94Z",
    "M33 88H67Q75 90 72 105L70 125L76 145H24L30 125L20 158L8 155L19 107Q20 90 33 88Z",
    "M35 90Q50 104 65 90Q81 88 79 110L70 113L68 130Q83 144 91 179Q50 198 9 179Q17 144 32 130L30 113L21 110Q19 88 35 90",
    "M39 88L50 97L61 88L75 94L86 120L72 124L69 114L75 146H25L31 114L28 124L14 120L25 94Z",
    "M39 89Q50 103 61 89L73 95L69 129L93 227Q50 243 7 227L31 129L27 95Z",
    "M31 88H39L41 100H59L61 88H69L71 129Q88 150 91 191Q50 208 9 191Q12 150 29 129Z",
    "M39 89L50 102L61 89L75 94L85 114L71 120L69 112L74 145H26L31 112L29 120L15 114L25 94Z",
  ][t >= 10 ? 1 : t];
  let top =
    fabric(bodice, cloth, "motif") +
    (print === 1 && !clothSet[0]?.kind
      ? p(heartShape, "#ff6689") + line("M42 114Q42 109 46 112")
      : "");
  if (t === 6 || t === 9)
    top +=
      line("M50 98V" + (t === 6 ? 143 : 112), "#47245d66", 1) +
      both(p("M38 88L50 97L41 105L33 91Z", w)) +
      repeatArt(t === 6 ? 5 : 2, (j) => e(50, 102 + j * 9, 1.25, 1.25, w));
  if (t === 8) top += both(e(35, 102, 2, 2, gold)) + r(42, 108, 16, 13, cloth);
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
  if (gowns && t < 10)
    top +=
      r(30, 128, 40, 6, "#ffe395", 2) +
      bow(64, 131, gold, 0.87) +
      line(
        t === 7
          ? "M11 224Q50 238 89 224"
          : t === 8
            ? "M12 188Q50 203 88 188"
            : "M17 179Q50 190 83 179",
        w,
        1.6,
      );
  if (t === 5)
    top +=
      fabric(
        "M31 134H69Q79 147 84 162Q50 174 16 162Q23 144 31 134Z",
        cloth,
        "motif",
      ) + line("M16 162Q50 174 84 162", w, 2);
  if (t >= 10) top = couture(t, id, ink[0], clothSet[0], print);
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
  if (s >= 6) shoes = both(summerShoe(s, sole, skin, fabric));
  let head = realHead(model, id, characterFace(model, id, brown, skin));
  if ((model.avatar || state.avatar).original && (look[10] || 0) < 6)
    head += '<g class="farewellMouth">' + portraitPatch("open") + "</g>";
  head += earrings(ear, ink[5], id) + glasses(g, ink[2], id);
  if (hat)
    head += headwear(
      hat,
      ink[7] || (hat === 11 ? "#e33e50" : "#a865de"),
      fabric,
      hair,
    );
  if (look[11] >= 12) head += realClip(look[11], hat, hair);
  else if (look[11])
    head += hairDecoration(
      look[11],
      ink[11] || (look[11] === 11 ? "#fff6df" : "#e96694"),
      hat,
    );
  const tilt = [0, 0, -5, 3, -3, 5, -2, 4, -3, 0][look[10]];
  if (tilt) {
    head = `<g transform="rotate(${tilt} 50 72)">` + head + "</g>";
    back = `<g transform="rotate(${tilt} 50 72)">` + back + "</g>";
  }
  return `<svg viewBox="${view}" stroke="#55233799" stroke-width=".75" stroke-linejoin="round" stroke-linecap="round"><defs>${defs}</defs>${bodyArt(id, view, model, [back, legs + arms + neck + (gowns ? "" : bottom) + top + shoes, head])}</svg>`;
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
      if (part === 4) {
        m.print = i;
        m.textiles = [];
      } else if (part !== 8) {
        m.look[part] = i;
        if (chosen !== i) {
          m.ink[part] = null;
          if (part === 0 && i >= 10) {
            m.print = 3;
            m.textiles = [...state.textiles];
            m.textiles[0] = null;
          }
        }
        if (part === 1 && isDress(m.look[0])) m.look[0] = 1;
      }
      let cut =
        part === 0 && isDress(i)
          ? i === 7
            ? "0 83 100 158"
            : "0 83 100 126"
          : part === 1 && i === 1
            ? "10 130 80 108"
            : part === 11
              ? "-5 -21 110 70"
              : part >= 9
                ? "-12 -23 124 148"
                : crops[part];
      return btn(
        "<span>" +
          (part === 5 && i
            ? svg(earrings(i, m.ink[5], "ear" + i, true), "-14 -5 28 15")
            : part === 2 && i
              ? svg(glasses(i, m.ink[2], "frame" + i), "15 35 70 31")
              : styled(m, cut, "mini" + i)) +
          "</span>" +
          (part === 8 ? "Look " + (i + 1) : name),
        part === 8 ? "favorite(" + i + ")" : "wear(" + i + ")",
        part !== 8 && chosen === i,
      );
    })
    .join("");
  const zoomView =
    part === 2 || part === 5 || part === 10
      ? "-15 -19 130 131"
      : [6, 7, 9, 11].includes(part)
        ? "-27 -27 154 158"
        : part === 3
          ? "6 175 88 84"
          : part === 1
            ? "0 116 100 130"
            : "-5 66 110 130";
  scene.innerHTML =
    '<div class="mirror"><div class="doll">' +
    styled(reactionModel(), zoomed ? zoomView : undefined) +
    "</div>" +
    '<button class="helloButton" onclick="sayBye()">👋 Tchau</button>' +
    btn(zoomed ? "Corpo inteiro" : "Ampliar", "zoomed=!zoomed;draw()") +
    '</div><div class="rack ' +
    ([2, 5].includes(part) ? "jewels" : "") +
    '"><div class="closetTools">' +
    btn("Textura", "textileMenu()", true) +
    btn("Sem acessórios", "removeHeadGear()") +
    btn("✕ Sair", "change(0)") +
    '</div><div class="sections">' +
    wardrobe
      .map((x, i) =>
        btn(i === 1 ? "Calça e saia" : x, "choosePart(" + i + ")", part === i),
      )
      .join("") +
    "</div>" +
    (part === 10
      ? btn(
          state.blink ? "Desligar piscadas" : "Ativar piscadas",
          "toggleLids()",
        )
      : "") +
    (part === 6
      ? btn(
          state.noBows ? "Mostrar laços" : "Tirar laços",
          "state.noBows=!state.noBows;draw()",
        )
      : "") +
    '<div class="pieces">' +
    grid +
    "</div>" +
    (part === 8
      ? btn("♥ Salvar este look", "favorite(-1);pop()", true)
      : [9, 10].includes(part)
        ? part === 10
          ? "<small>Automática muda a expressão ao trocar o look.</small>"
          : ""
        : part === 4 || ([6, 11].includes(part) && chosen >= 12)
          ? ""
          : (part === 6 ? "<small>Cor dos laços</small>" : "") +
            ([0, 1, 3].includes(part)
              ? btn("Cor original", "state.ink[part]=null;applyEdit()")
              : "") +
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
  const panel = scene.querySelector(".rack");
  panel.scrollTop = rackY;
  panel.onscroll = () => {
    if (panel.isConnected) rackY = panel.scrollTop;
  };
}
let rackY = 0;
function tint(i) {
  if ([2, 5, 7, 11].includes(part) && !state.look[part]) state.look[part] = 1;
  if (part === 6 && ![1, 2, 3, 8, 10, 11].includes(state.look[6]))
    state.look[6] = 1;
  if (part === 1 && isDress(state.look[0])) state.look[0] = 1;
  state.ink[part] = swatches[i];

  react();
  pop();
  draw();
}
function choosePart(i) {
  rackY = 0;
  part = i;
  zoomed = [2, 5, 6, 7, 9, 10, 11].includes(i);
  state.reaction = 0;
  draw();
}
