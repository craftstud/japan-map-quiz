// ==================================================
// 日本地図パズルクイズ 完全版
// 画像フォルダ：image/
// 都道府県画像：4000px × 4000px、背景透過PNG
// ==================================================

const prefectures = [
  { no: 1,  name: "北海道",   file: "pref_01_hokkaido_white.png",     x: 81, y: 15 },
  { no: 2,  name: "青森県",   file: "pref_02_aomoriken_white.png",    x: 68, y: 30 },
  { no: 3,  name: "岩手県",   file: "pref_03_iwateken_white.png",     x: 71, y: 36 },
  { no: 4,  name: "宮城県",   file: "pref_04_miyagiken_white.png",    x: 69, y: 42 },
  { no: 5,  name: "秋田県",   file: "pref_05_akitaken_white.png",     x: 67, y: 35 },
  { no: 6,  name: "山形県",   file: "pref_06_yamagataken_white.png",  x: 65, y: 42 },
  { no: 7,  name: "福島県",   file: "pref_07_fukushimaken_white.png", x: 65, y: 48 },
  { no: 8,  name: "茨城県",   file: "pref_08_ibarakiken_white.png",   x: 67, y: 54 },
  { no: 9,  name: "栃木県",   file: "pref_09_tochigiken_white.png",   x: 62, y: 52 },
  { no: 10, name: "群馬県",   file: "pref_10_gunmaken_white.png",     x: 58, y: 52 },
  { no: 11, name: "埼玉県",   file: "pref_11_saitamaken_white.png",   x: 60, y: 55 },
  { no: 12, name: "千葉県",   file: "pref_12_chibaken_white.png",     x: 65, y: 60 },
  { no: 13, name: "東京都",   file: "pref_13_tokyoto_white.png",      x: 59, y: 57 },
  { no: 14, name: "神奈川県", file: "pref_14_kanagawaken_white.png",  x: 59, y: 60 },
  { no: 15, name: "新潟県",   file: "pref_15_niigataken_white.png",   x: 56, y: 46 },
  { no: 16, name: "富山県",   file: "pref_16_toyamaken_white.png",    x: 51, y: 50 },
  { no: 17, name: "石川県",   file: "pref_17_ishikawaken_white.png",  x: 47, y: 49 },
  { no: 18, name: "福井県",   file: "pref_18_fukuiken_white.png",     x: 44, y: 54 },
  { no: 19, name: "山梨県",   file: "pref_19_yamanashiken_white.png", x: 56, y: 57 },
  { no: 20, name: "長野県",   file: "pref_20_naganoken_white.png",    x: 54, y: 53 },
  { no: 21, name: "岐阜県",   file: "pref_21_gifuken_white.png",      x: 49, y: 56 },
  { no: 22, name: "静岡県",   file: "pref_22_shizuokaken_white.png",  x: 53, y: 60 },
  { no: 23, name: "愛知県",   file: "pref_23_aichiken_white.png",     x: 50, y: 59 },
  { no: 24, name: "三重県",   file: "pref_24_mieken_white.png",       x: 47, y: 64 },
  { no: 25, name: "滋賀県",   file: "pref_25_shigaken_white.png",     x: 45, y: 58 },
  { no: 26, name: "京都府",   file: "pref_26_kyotofu_white.png",      x: 41, y: 53 },
  { no: 27, name: "大阪府",   file: "pref_27_osakafu_white.png",      x: 40, y: 61 },
  { no: 28, name: "兵庫県",   file: "pref_28_hyogoken_white.png",     x: 39, y: 57 },
  { no: 29, name: "奈良県",   file: "pref_29_naraken_white.png",      x: 43, y: 63 },
  { no: 30, name: "和歌山県", file: "pref_30_wakayamaken_white.png",  x: 41, y: 68 },
  { no: 31, name: "鳥取県",   file: "pref_31_tottoriken_white.png",   x: 35, y: 54 },
  { no: 32, name: "島根県",   file: "pref_32_shimaneken_white.png",   x: 27, y: 55 },
  { no: 33, name: "岡山県",   file: "pref_33_okayamaken_white.png",   x: 34, y: 58 },
  { no: 34, name: "広島県",   file: "pref_34_hiroshimaken_white.png", x: 30, y: 59 },
  { no: 35, name: "山口県",   file: "pref_35_yamaguchiken_white.png", x: 23, y: 60 },
  { no: 36, name: "徳島県",   file: "pref_36_tokushimaken_white.png", x: 36, y: 64 },
  { no: 37, name: "香川県",   file: "pref_37_kagawaken_white.png",    x: 34, y: 62 },
  { no: 38, name: "愛媛県",   file: "pref_38_ehimeken_white.png",     x: 29, y: 63 },
  { no: 39, name: "高知県",   file: "pref_39_kochiken_white.png",     x: 32, y: 67 },
  { no: 40, name: "福岡県",   file: "pref_40_fukuokaken_white.png",   x: 19, y: 60 },
  { no: 41, name: "佐賀県",   file: "pref_41_sagaken_white.png",      x: 16, y: 62 },
  { no: 42, name: "長崎県",   file: "pref_42_nagasakiken_white.png",  x: 13, y: 66 },
  { no: 43, name: "熊本県",   file: "pref_43_kumamotoken_white.png",  x: 20, y: 68 },
  { no: 44, name: "大分県",   file: "pref_44_oitaken_white.png",      x: 23, y: 66 },
  { no: 45, name: "宮崎県",   file: "pref_45_miyazakiken_white.png",  x: 24, y: 72 },
  { no: 46, name: "鹿児島県", file: "pref_46_kagoshimaken_white.png", x: 16, y: 77 },
  { no: 47, name: "沖縄県",   file: "pref_47_okinawaken_white.png",   x: 3, y: 94 }
];

const titleScreen = document.getElementById("title-screen");
const gameScreen = document.getElementById("game-screen");
const resultScreen = document.getElementById("result-screen");

const startButton = document.getElementById("start-button");
const checkButton = document.getElementById("check-button");
const backButton = document.getElementById("back-button");

const gameMap = document.getElementById("game-map");
const resultMap = document.getElementById("result-map");
const gameMapInner = document.getElementById("game-map-inner");
const resultMapInner = document.getElementById("result-map-inner");

const answerList = document.getElementById("answer-list");
const resultAnswerList = document.getElementById("result-answer-list");

const gameColorLayer = document.getElementById("game-color-layer");
const gameNumberLayer = document.getElementById("game-number-layer");
const resultColorLayer = document.getElementById("result-color-layer");
const resultNumberLayer = document.getElementById("result-number-layer");

const scoreText = document.getElementById("score-text");

const inputMap = new Map();
const gameColorMap = new Map();
const resultColorMap = new Map();
const hitCanvasMap = new Map();

let activeNo = null;

const panState = {
  game: { x: 0, y: 0 },
  result: { x: 0, y: 0 }
};

init();

function init() {
  buildAnswerInputs();
  buildMapLayers(gameColorLayer, gameNumberLayer, gameColorMap, true);
  buildMapLayers(resultColorLayer, resultNumberLayer, resultColorMap, false);
  prepareHitCanvases();

  startButton.addEventListener("click", startGame);
  checkButton.addEventListener("click", checkAnswers);
  backButton.addEventListener("click", resetGame);

  setupDraggableMap(gameMap, gameMapInner, "game");
  setupDraggableMap(resultMap, resultMapInner, "result");
}

function buildAnswerInputs() {
  answerList.innerHTML = "";

  prefectures.forEach((pref) => {
    const row = document.createElement("div");
    row.className = "answer-row";

    const number = document.createElement("div");
    number.className = "number-circle";
    number.textContent = formatNo(pref.no);

    const input = document.createElement("input");
    input.className = "answer-input";
    input.type = "text";
    input.id = `answer-${pref.no}`;
    input.dataset.no = pref.no;
    input.autocomplete = "off";
    input.spellcheck = false;

    input.addEventListener("focus", () => setActivePrefecture(pref.no));
    input.addEventListener("click", () => setActivePrefecture(pref.no));

    row.appendChild(number);
    row.appendChild(input);
    answerList.appendChild(row);

    inputMap.set(pref.no, input);
  });
}

function buildMapLayers(colorLayer, numberLayer, colorMap, clickableNumbers) {
  colorLayer.innerHTML = "";
  numberLayer.innerHTML = "";

  prefectures.forEach((pref) => {
    const colorPiece = document.createElement("div");
    colorPiece.className = "pref-color";
    colorPiece.dataset.no = pref.no;

    const url = `image/${pref.file}`;
    colorPiece.style.webkitMaskImage = `url("${url}")`;
    colorPiece.style.maskImage = `url("${url}")`;

    colorLayer.appendChild(colorPiece);
    colorMap.set(pref.no, colorPiece);

    const number = document.createElement("div");
    number.className = "pref-number";
    number.textContent = formatNo(pref.no);
    number.style.left = `${pref.x}%`;
    number.style.top = `${pref.y}%`;

    if (clickableNumbers) {
      number.addEventListener("click", (event) => {
        event.stopPropagation();
        focusAnswer(pref.no);
      });
    }

    numberLayer.appendChild(number);
  });
}

function prepareHitCanvases() {
  prefectures.forEach((pref) => {
    const img = new Image();
    img.src = `image/${pref.file}`;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 4000;
      canvas.height = 4000;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, 4000, 4000);

      hitCanvasMap.set(pref.no, canvas);
    };

    img.onerror = () => {
      console.error(`画像が読み込めません: image/${pref.file}`);
    };
  });
}

function setupDraggableMap(mapBox, mapInner, key) {
  let isPointerDown = false;
  let hasMoved = false;
  let startClientX = 0;
  let startClientY = 0;
  let startPanX = 0;
  let startPanY = 0;

  mapBox.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) {
      return;
    }

    isPointerDown = true;
    hasMoved = false;

    startClientX = event.clientX;
    startClientY = event.clientY;
    startPanX = panState[key].x;
    startPanY = panState[key].y;

    mapBox.setPointerCapture(event.pointerId);
  });

  mapBox.addEventListener("pointermove", (event) => {
    if (!isPointerDown) return;

    const dx = event.clientX - startClientX;
    const dy = event.clientY - startClientY;

    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      hasMoved = true;
    }

    panState[key].x = startPanX + dx;
    panState[key].y = startPanY + dy;

    mapInner.style.transform = `translate(${panState[key].x}px, ${panState[key].y}px)`;
  });

  mapBox.addEventListener("pointerup", (event) => {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (!hasMoved && key === "game") {
      handleMapPoint(event.clientX, event.clientY);
    }
  });

  mapBox.addEventListener("pointercancel", () => {
    isPointerDown = false;
  });
}

function handleMapPoint(clientX, clientY) {
  const innerRect = gameMapInner.getBoundingClientRect();

  const localX = clientX - innerRect.left;
  const localY = clientY - innerRect.top;

  if (localX < 0 || localY < 0 || localX > innerRect.width || localY > innerRect.height) {
    return;
  }

  const imageX = Math.floor((localX / innerRect.width) * 4000);
  const imageY = Math.floor((localY / innerRect.height) * 4000);

  const clickedNo = getPrefectureNoByPixel(imageX, imageY);

  if (clickedNo) {
    focusAnswer(clickedNo);
  }
}

function getPrefectureNoByPixel(x, y) {
  for (const pref of prefectures) {
    const canvas = hitCanvasMap.get(pref.no);
    if (!canvas) continue;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const pixel = ctx.getImageData(x, y, 1, 1).data;

    if (pixel[3] > 10) {
      return pref.no;
    }
  }

  return null;
}

function focusAnswer(no) {
  const input = inputMap.get(no);
  if (!input) return;

  input.focus();
  setActivePrefecture(no);
}

function setActivePrefecture(no) {
  activeNo = Number(no);

  gameColorMap.forEach((piece, key) => {
    piece.classList.toggle("active", Number(key) === activeNo);
  });
}

function clearActivePrefecture() {
  activeNo = null;

  gameColorMap.forEach((piece) => {
    piece.classList.remove("active");
  });
}

function showScreen(target) {
  titleScreen.classList.remove("active");
  gameScreen.classList.remove("active");
  resultScreen.classList.remove("active");
  target.classList.add("active");
}

function startGame() {
  clearActivePrefecture();
  showScreen(gameScreen);
}

function checkAnswers() {
  let correctCount = 0;

  resultColorMap.forEach((piece) => {
    piece.classList.remove("correct", "active");
  });

  resultAnswerList.innerHTML = "";

  prefectures.forEach((pref) => {
    const input = inputMap.get(pref.no);
    const userAnswer = trimSpaces(input.value);
    const isCorrect = userAnswer === pref.name;

    if (isCorrect) {
      correctCount++;
      const resultPiece = resultColorMap.get(pref.no);
      if (resultPiece) {
        resultPiece.classList.add("correct");
      }
    }

    buildResultRow(pref, userAnswer, isCorrect);
  });

  scoreText.textContent = `${correctCount}/47`;

  clearActivePrefecture();
  showScreen(resultScreen);
}

function buildResultRow(pref, userAnswer, isCorrect) {
  const row = document.createElement("div");
  row.className = "result-row";

  const number = document.createElement("div");
  number.className = "number-circle";
  number.textContent = formatNo(pref.no);

  const textBox = document.createElement("div");
  textBox.className = "result-text-box";

  if (isCorrect) {
    const mark = document.createElement("span");
    mark.className = "correct-mark";
    mark.textContent = `${pref.name}　○`;
    textBox.appendChild(mark);
  } else {
    const user = document.createElement("span");
    user.className = "user-answer wrong";
    user.textContent = userAnswer === "" ? "未入力" : userAnswer;

    const correct = document.createElement("span");
    correct.className = "correct-answer";
    correct.textContent = pref.name;

    textBox.appendChild(user);
    textBox.appendChild(correct);
  }

  row.appendChild(number);
  row.appendChild(textBox);
  resultAnswerList.appendChild(row);
}

function resetGame() {
  inputMap.forEach((input) => {
    input.value = "";
  });

  gameColorMap.forEach((piece) => {
    piece.classList.remove("active", "correct");
  });

  resultColorMap.forEach((piece) => {
    piece.classList.remove("active", "correct");
  });

  resultAnswerList.innerHTML = "";
  scoreText.textContent = "0/47";
  activeNo = null;

  panState.game.x = 0;
  panState.game.y = 0;
  panState.result.x = 0;
  panState.result.y = 0;

  gameMapInner.style.transform = "translate(0px, 0px)";
  resultMapInner.style.transform = "translate(0px, 0px)";

  showScreen(titleScreen);
}

function trimSpaces(text) {
  return text.replace(/^[\s　]+|[\s　]+$/g, "");
}

function formatNo(no) {
  return String(no).padStart(2, "0");
}