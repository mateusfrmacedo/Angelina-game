lists[2].push(
  "Lili",
  "Nina",
  "Sol",
  "Malu",
  "Flor",
  "Pérola",
  "Duda",
  "Lola",
  "Bel",
);
const dollSkins = [
  "#ffd4b1",
  "#b76f4c",
  "#e4a47b",
  "#804333",
  "#f3ba8f",
  "#f6ceb4",
];
const dollHair = [
  "#543024",
  "#e9a345",
  "#362134",
  "#ad5637",
  "#7a4732",
  "#804fc1",
  "#ee83ba",
  "#46a9ad",
];
function dollDefaults(n) {
  const j = lists[2].indexOf(n);
  return {
    name: n,
    skin: j % 6,
    hair: j % 8,
    cut: j % 6,
    dress: j % 4,
    acc: j % 5,
  };
}
function dollPicture(n, c, m = dollDefaults(n)) {
  const { skin, hair, cut, dress, acc } = m,
    f = dollSkins[skin],
    h = dollHair[hair];
  const ears = pair((j) => e(31 + j * 58, 39, 6, 8, f));
  const wig = [
    pair((j) => e(27 + 66 * j, 19, 15, 15, h)),
    pair((j) => e(28 + j * 64, 46, 12, 25, h)),
    e(60, 39, 34, 34, h),
    repeatArt(12, (j) =>
      e(60 + 33 * Math.cos(j * 0.52), 35 + 23 * Math.sin(j * 0.52), 12, 11, h),
    ),
    pair((j) =>
      repeatArt(5, (a) => e(29 + j * 62 + (a % 2) * 3, 41 + a * 6, 6, 6, h)),
    ),
    e(60, 46, 35, 39, h),
  ][cut];
  const head =
    ears +
    e(60, 37, 30, 26, f) +
    p("M30 36C21 0 98 -6 90 37Q70 31 66 19Q53 32 30 36", h) +
    pair(
      (j) =>
        e(47 + j * 26, 40, 7, 8, dark) +
        e(45 + j * 26, 37, 3, 3, "white") +
        e(41 + j * 38, 49, 4, 2, "#ff8f92"),
    ) +
    p("M55 51Q60 58 65 51");
  const outfit = [
    p("M49 59H71L83 85H37Z", c),
    r(42, 58, 36, 24, c) + r(43, 76, 34, 11, "#629ed8"),
    p("M46 57H74L78 78Q60 96 42 78Z", c) + r(40, 75, 40, 9, w),
    r(42, 58, 36, 24, c) + p("M44 75H76L84 87H36Z", gold),
  ][dress];
  return svg(
    wig +
      pair(
        (j) =>
          r(46 + 18 * j, 78, 10, 18, f) +
          r(42 + j * 20, 89, 16, 9, c) +
          e(41 + j * 38, 71, 5, 10, f),
      ) +
      outfit +
      flower(60, 72, 0.55) +
      head +
      [
        flower(82, 21, 1),
        bow(39, 16, c, 0.9),
        p("M42 17L36 4L52 10L60 1L68 10L84 4L78 17Z", gold),
        pair((j) => e(47 + j * 26, 40, 11, 10, "none")) + p("M58 40H62"),
        p("M29 22Q59 -6 91 22Z", c) + r(23, 20, 74, 6, c),
      ][acc],
  );
}
let editing;
function dollEditor() {
  let o = room().stuff[sel];
  editing = { ...(o.doll || dollDefaults(o.n)), color: o.c };
  modal(
    '<h2>Minha boneca</h2><div id="modelDoll"></div><input id="dollName" autocomplete="off" style="font:inherit;user-select:text;-webkit-user-select:text;border-radius:14px;padding:8px;width:85%" maxlength="18" placeholder="Nome da boneca"><div>' +
      ["Pele", "Cabelo", "Penteado", "Roupa", "Acessório", "Cor da roupa"]
        .map((x, i) => btn(x, "cycleDoll(" + i + ")"))
        .join("") +
      "</div>" +
      btn("Voltar", "book.close()") +
      btn("Salvar", "saveDoll()", true),
  );
  $("dollName").value = o.doll?.name || "";
  refreshDoll();
}
function refreshDoll() {
  $("modelDoll").innerHTML = dollPicture("", colors[editing.color], editing);
}
function cycleDoll(i) {
  const key = ["skin", "hair", "cut", "dress", "acc", "color"][i];
  editing[key] = (editing[key] + 1) % [6, 8, 6, 4, 5, colors.length][i];
  refreshDoll();
  pop();
}
function saveDoll() {
  const o = room().stuff[sel];
  editing.name = $("dollName").value.trim() || o.n;
  o.c = editing.color;
  o.doll = editing;
  book.close();
  draw();
}
function dollInRoom(o) {
  return (
    dollPicture(o.n, colors[o.c], o.doll) +
    (o.doll ? '<small class="tag">' + esc(o.doll.name) + "</small>" : "")
  );
}
