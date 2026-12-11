// 1. VEB TIZIMLARI BO'YICHA 6 TA OSON VA BOSHLANG'ICH VARIANT
const variants = [
    {
        title: "1-variant: HTML asoslari",
        words: [
            { answer: "HTML", clue: "Veb-sahifa tuzilmasini yaratuvchi asosiy belgilash tili" },
            { answer: "TAG", clue: "HTMLda burchakli qavslar (< >) ichiga yoziladigan element nomi" },
            { answer: "BODY", clue: "Sahifaning foydalanuvchiga ko'rinadigan asosiy qismi" },
            { answer: "HEAD", clue: "Sahifa sarlavhasi va sozlamalari turadigan yuqori qism" },
            { answer: "TITLE", clue: "Brauzer yorlig'ida (tab) ko'rinadigan sahifa nomi" },
            { answer: "LINK", clue: "Boshqa sahifaga o'tish uchun bosiladigan havola" },
            { answer: "IMG", clue: "Sahifaga rasm qo'yish uchun ishlatiladigan qisqa teg" },
            { answer: "FORM", clue: "Foydalanuvchidan ma'lumot kiritish oynasi" },
            { answer: "INPUT", clue: "Matn yoki raqam yozish uchun kiritish maydoni" },
            { answer: "BUTTON", clue: "Bosiladigan tugma elementi" },
            { answer: "DIV", clue: "Elementlarni guruhlash uchun blok tegi" },
            { answer: "TABLE", clue: "Qator va ustunlardan iborat jadval tegi" }
        ]
    },
    {
        title: "2-variant: CSS dizayn va ko'rinish",
        words: [
            { answer: "CSS", clue: "Veb-sahifaga rang va dizayn beruvchi uslublar tili" },
            { answer: "COLOR", clue: "Matn rangini o'zgartirish uchun CSS xususiyati" },
            { answer: "FONT", clue: "Yozuvlarning shrift turi va ko'rinishi" },
            { answer: "PADDING", clue: "Chegara bilan ichidagi matn orasidagi ichki masofa" },
            { answer: "MARGIN", clue: "Elementning tashqi chegarasidan bo'lgan masofa" },
            { answer: "BORDER", clue: "Element atrofini o'rab turuvchi chiziq" },
            { answer: "FLEX", clue: "Elementlarni bir qatorda moslashuvchan joylash usuli" },
            { answer: "GRID", clue: "Qator va ustunli ikki o'lchovli to'r tizimi" },
            { answer: "WIDTH", clue: "Elementning kengligini belgilovchi xossa" },
            { answer: "HEIGHT", clue: "Elementning balandligini belgilovchi xossa" },
            { answer: "HOVER", clue: "Sichqoncha element ustiga borganda ishlaydigan holat" },
            { answer: "CLASS", clue: "Bir nechta elementga bir xil dizayn berish nomi" }
        ]
    },
    {
        title: "3-variant: JavaScript boshlang'ich",
        words: [
            { answer: "CONST", clue: "O'zgarmas qiymatli o'zgaruvchi yaratish kalit so'zi" },
            { answer: "LET", clue: "Qiymati o'zgarishi mumkin bo'lgan o'zgaruvchi kalit so'zi" },
            { answer: "FUNCTION", clue: "Muayyan vazifani bajaruvchi kod bloki" },
            { answer: "ARRAY", clue: "Qiymatlarni tartibli ro'yxatda saqlovchi massiv" },
            { answer: "OBJECT", clue: "Kalit va qiymat ko'rinishida ma'lumot saqlovchi tuzilma" },
            { answer: "ALERT", clue: "Ekranda kichik xabar oynasini chiqaruvchi buyruq" },
            { answer: "CONSOLE", clue: "Dasturchi tekshiruv yozuvlarini chiqaradigan oyna" },
            { answer: "STRING", clue: "Qo'shtirnoq ichida yoziladigan matn turi" },
            { answer: "NUMBER", clue: "Hisob-kitobda ishlatiladigan son turi" },
            { answer: "BOOLEAN", clue: "Faqat rost (true) yoki yolg'on (false) qiymatli tur" },
            { answer: "RETURN", clue: "Funksiyadan natijani qaytarish kalit so'zi" },
            { answer: "LOOP", clue: "Kodning bir necha marta takrorlanib ishlashi (tsikl)" }
        ]
    },
    {
        title: "4-variant: DOM va Hodisalar",
        words: [
            { answer: "DOM", clue: "HTML sahifani JavaScript orqali boshqarish daraxti" },
            { answer: "EVENT", clue: "Bosish yoki tugma bosish kabi sahifa hodisasi" },
            { answer: "CLICK", clue: "Sichqoncha bilan bir marta bosish hodisasi" },
            { answer: "KEYUP", clue: "Klaviatura tugmasi qo'yib yuborilganda bo'ladigan hodisa" },
            { answer: "VALUE", clue: "Input maydoniga yozilgan joriy matn qiymati" },
            { answer: "STYLE", clue: "Elementning CSS ko'rinishini o'zgartirish xossasi" },
            { answer: "APPEND", clue: "Yangi elementni ro'yxat yoki konteynerga qo'shish" },
            { answer: "REMOVE", clue: "Element yoki sinfni sahifadan olib tashlash" },
            { answer: "FOCUS", clue: "Kursor kiritish maydonida faol bo'lib turishi" },
            { answer: "TARGET", clue: "Hodisa sodir bo'lgan aniq HTML element" },
            { answer: "QUERY", clue: "Selektor yordamida elementni topish usuli" },
            { answer: "STORAGE", clue: "Ma'lumotni brauzer xotirasida saqlash joyi" }
        ]
    },
    {
        title: "5-variant: Internet, Tarmoq va Veb",
        words: [
            { answer: "WEB", clue: "O'zaro bog'langan internet sahifalar tizimi" },
            { answer: "URL", clue: "Veb-sahifaning internetdagi manzili" },
            { answer: "HTTP", clue: "Brauzer va server ma'lumot almashish protokoli" },
            { answer: "HTTPS", clue: "Xavfsiz shifrlangan veb aloqa protokoli" },
            { answer: "SERVER", clue: "Sayt fayllarini saqlab javob beruvchi kompyuter" },
            { answer: "CLIENT", clue: "Serverga so'rov yuboruvchi foydalanuvchi brauzeri" },
            { answer: "BROWSER", clue: "Veb-sahifalarni ochib ko'rsatuvchi dastur (Chrome, Edge)" },
            { answer: "DOMAIN", clue: "Saytning o'qishga oson nomlangan manzili (masalan, .uz)" },
            { answer: "HOSTING", clue: "Sayt fayllari internetda doimiy turadigan xizmat" },
            { answer: "REQUEST", clue: "Brauzerning serverga yuboradigan ma'lumot so'rovi" },
            { answer: "RESPONSE", clue: "Serverning so'rovga qaytaradigan javobi" },
            { answer: "JSON", clue: "Ma'lumotlarni almashishda ishlatiladigan matn formati" }
        ]
    },
    {
        title: "6-variant: Git, GitHub va Veb vositalar",
        words: [
            { answer: "GIT", clue: "Kod o'zgarishlarini nazorat qiluvchi versiya tizimi" },
            { answer: "GITHUB", clue: "Git loyihalarini internetda saqlash platformasi" },
            { answer: "COMMIT", clue: "O'zgarishlarni izoh bilan tarixga saqlash" },
            { answer: "BRANCH", clue: "Asosiy kodga zarar bermay yangi ish yuritish tarmog'i" },
            { answer: "MERGE", clue: "Ikki branch o'zgarishlarini birlashtirish buyrug'i" },
            { answer: "PUSH", clue: "Mahalliy commitlarni GitHub’ga yuborish" },
            { answer: "PULL", clue: "Masofaviy o'zgarishlarni kompyuterga tortib olish" },
            { answer: "CLONE", clue: "GitHub’dagi loyihani kompyuterga nusxalab olish" },
            { answer: "INIT", clue: "Yangi Git omborini ishga tushirish buyrug'i" },
            { answer: "STATUS", clue: "O'zgargan fayllar holatini ko'rsatuvchi buyruq" },
            { answer: "PAGES", clue: "Statik saytni GitHub orqali bepul joylash xizmati" },
            { answer: "README", clue: "Loyiha haqida ma'lumot yoziladigan kirish fayli" }
        ]
    }
];

// 2. O'ZGARUVCHILAR VA HOLAT
const MAX_HINTS = 6;
let currentVariantIndex = 0;
let hintsRemaining = MAX_HINTS;
let placedWords = [];
let gridMatrix = [];
let activeDirection = "across";
let activeWordObj = null;
let selectedCell = { row: null, col: null };
let soundEnabled = true;
let honeyLevel = 0;

// Taymer holati
let timerSeconds = 0;
let timerInterval = null;
let isTimerRunning = false;

// Sichqonchaning joriy pozitsiyasi
let mousePos = { x: null, y: null };

// DOM elementlarini olish
const gridElement = document.getElementById("crossword-grid");
const acrossCluesEl = document.getElementById("across-clues");
const downCluesEl = document.getElementById("down-clues");
const timerEl = document.getElementById("timer");
const winMessageEl = document.getElementById("win-message");
const finalTimeEl = document.getElementById("final-time");
const finalVariantEl = document.getElementById("final-variant");
const finalHintsEl = document.getElementById("final-hints");
const switchVariantBtn = document.getElementById("switch-variant-btn");
const variantSubtitleEl = document.getElementById("variant-subtitle");
const startTimerBtn = document.getElementById("start-timer-btn");
const stopTimerBtn = document.getElementById("stop-timer-btn");
const restartTimerBtn = document.getElementById("restart-timer-btn");
const hintBtn = document.getElementById("hint-btn");
const hintsLeftEl = document.getElementById("hints-left");
const soundToggleBtn = document.getElementById("sound-toggle-btn");
const progressCountEl = document.getElementById("progress-count");
const progressPercentEl = document.getElementById("progress-percent");
const progressFillEl = document.getElementById("progress-fill");
const activeClueTextEl = document.getElementById("active-clue-text");
const honeyPercentEl = document.getElementById("honey-percent");
const honeyMeterFillEl = document.getElementById("honey-meter-fill");

// 3. YUMSHOQ OVOZ EFFEKTLARI (WEB AUDIO API)
function playTone(freq = 520, duration = 0.08, type = "sine") {
    if (!soundEnabled) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (_) {}
}

soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggleBtn.textContent = soundEnabled ? "🔊 Ovoz: ON" : "🔇 Ovoz: OFF";
    if (soundEnabled) playTone(640, 0.09);
});

// 4. KROSSVORD TO'RINI AVTOMATIK KESISHTIRIB TUZISH
function generateCrossword(wordsList) {
    const sorted = [...wordsList].sort((a, b) => b.answer.length - a.answer.length);
    const size = 20;
    let board = Array.from({ length: size }, () => Array(size).fill(null));
    let placed = [];

    const first = sorted[0];
    const startRow = Math.floor(size / 2);
    const startCol = Math.floor((size - first.answer.length) / 2);
    placeWordOnBoard(board, first, startRow, startCol, "across", placed);

    for (let i = 1; i < sorted.length; i++) {
        const current = sorted[i];
        let isPlaced = false;

        for (let pWord of placed) {
            if (isPlaced) break;
            for (let cIdx = 0; cIdx < current.answer.length; cIdx++) {
                if (isPlaced) break;
                for (let pIdx = 0; pIdx < pWord.answer.length; pIdx++) {
                    if (current.answer[cIdx] === pWord.answer[pIdx]) {
                        const newDir = pWord.direction === "across" ? "down" : "across";
                        const newRow = newDir === "down" ? pWord.row - cIdx : pWord.row + pIdx;
                        const newCol = newDir === "down" ? pWord.col + pIdx : pWord.col - cIdx;

                        if (canPlaceWord(board, current.answer, newRow, newCol, newDir)) {
                            placeWordOnBoard(board, current, newRow, newCol, newDir, placed);
                            isPlaced = true;
                            break;
                        }
                    }
                }
            }
        }
    }

    return cropBoard(board, placed);
}

function canPlaceWord(board, word, row, col, dir) {
    const size = board.length;
    if (row < 1 || col < 1) return false;
    if (dir === "across" && col + word.length >= size - 1) return false;
    if (dir === "down" && row + word.length >= size - 1) return false;

    if (dir === "across") {
        if (board[row][col - 1] !== null || board[row][col + word.length] !== null) return false;
    } else {
        if (board[row - 1][col] !== null || board[row + word.length][col] !== null) return false;
    }

    for (let i = 0; i < word.length; i++) {
        const r = dir === "down" ? row + i : row;
        const c = dir === "across" ? col + i : col;
        const existing = board[r][c];

        if (existing !== null && existing !== word[i]) return false;

        if (existing === null) {
            if (dir === "across") {
                if (board[r - 1][c] !== null || board[r + 1][c] !== null) return false;
            } else {
                if (board[r][c - 1] !== null || board[r][c + 1] !== null) return false;
            }
        }
    }
    return true;
}

function placeWordOnBoard(board, wordObj, row, col, dir, placed) {
    for (let i = 0; i < wordObj.answer.length; i++) {
        const r = dir === "down" ? row + i : row;
        const c = dir === "across" ? col + i : col;
        board[r][c] = wordObj.answer[i];
    }
    placed.push({ ...wordObj, row, col, direction: dir });
}

function cropBoard(board, placed) {
    let minR = board.length, maxR = 0, minC = board.length, maxC = 0;
    for (let r = 0; r < board.length; r++) {
        for (let c = 0; c < board.length; c++) {
            if (board[r][c] !== null) {
                minR = Math.min(minR, r);
                maxR = Math.max(maxR, r);
                minC = Math.min(minC, c);
                maxC = Math.max(maxC, c);
            }
        }
    }

    const rows = maxR - minR + 1;
    const cols = maxC - minC + 1;
    const cropped = Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => board[minR + r][minC + c])
    );

    placed.forEach(w => {
        w.row -= minR;
        w.col -= minC;
    });

    placed.sort((a, b) => (a.row - b.row) || (a.col - b.col));
    let numberCounter = 1;
    const coordNumbers = {};

    placed.forEach(w => {
        const key = `${w.row},${w.col}`;
        if (!coordNumbers[key]) {
            coordNumbers[key] = numberCounter++;
        }
        w.number = coordNumbers[key];
    });

    return { matrix: cropped, words: placed, rows, cols };
}

// 5. SAHIFANI CHIZISH VA PROGRESS
function initGame() {
    winMessageEl.classList.add("hidden");
    hintsRemaining = MAX_HINTS;
    updateHintUI();

    const variant = variants[currentVariantIndex];
    variantSubtitleEl.textContent = variant.title;
    switchVariantBtn.textContent = `Variant (${currentVariantIndex + 1}/${variants.length})`;

    const generated = generateCrossword(variant.words);
    gridMatrix = generated.matrix;
    placedWords = generated.words;

    renderGrid(generated.rows, generated.cols);
    renderClues();
    loadProgress();
    updateProgressBar();
    checkSolvedWords();
    resetTimer();
}

function renderGrid(rows, cols) {
    gridElement.innerHTML = "";
    gridElement.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const cellDiv = document.createElement("div");
            cellDiv.className = "cell";
            cellDiv.dataset.row = r;
            cellDiv.dataset.col = c;

            if (gridMatrix[r][c] !== null) {
                cellDiv.classList.add("active-cell");

                const startingWord = placedWords.find(w => w.row === r && w.col === c);
                if (startingWord) {
                    const numSpan = document.createElement("span");
                    numSpan.className = "cell-number";
                    numSpan.textContent = startingWord.number;
                    cellDiv.appendChild(numSpan);
                }

                const input = document.createElement("input");
                input.type = "text";
                input.maxLength = 1;
                input.dataset.row = r;
                input.dataset.col = c;

                input.addEventListener("click", () => handleCellClick(r, c));
                input.addEventListener("input", (e) => handleInput(e, r, c));
                input.addEventListener("keydown", (e) => handleKeyDown(e, r, c));

                cellDiv.appendChild(input);
            }
            gridElement.appendChild(cellDiv);
        }
    }
}

function renderClues() {
    acrossCluesEl.innerHTML = "";
    downCluesEl.innerHTML = "";

    placedWords.forEach(word => {
        const li = document.createElement("li");
        li.className = "clue-item";
        li.id = `clue-${word.direction}-${word.number}`;
        li.innerHTML = `<strong>${word.number}.</strong> ${word.clue}`;

        li.addEventListener("click", () => {
            activeDirection = word.direction;
            highlightWord(word);
            const firstInput = getInputAt(word.row, word.col);
            if (firstInput) firstInput.focus();
            playTone(580, 0.06);
        });

        if (word.direction === "across") {
            acrossCluesEl.appendChild(li);
        } else {
            downCluesEl.appendChild(li);
        }
    });
}

function updateProgressBar() {
    let total = 0;
    let filled = 0;
    document.querySelectorAll(".cell input").forEach(input => {
        total++;
        if (input.value.trim() !== "") filled++;
    });

    const pct = total > 0 ? Math.round((filled / total) * 100) : 0;
    progressCountEl.textContent = `${filled} / ${total}`;
    progressPercentEl.textContent = `${pct}%`;
    progressFillEl.style.width = `${pct}%`;
}

function checkSolvedWords() {
    placedWords.forEach(word => {
        let isWordCompleteAndCorrect = true;
        for (let i = 0; i < word.answer.length; i++) {
            const r = word.direction === "down" ? word.row + i : word.row;
            const c = word.direction === "across" ? word.col + i : word.col;
            const input = getInputAt(r, c);
            if (!input || input.value.toUpperCase() !== word.answer[i]) {
                isWordCompleteAndCorrect = false;
                break;
            }
        }

        const clueEl = document.getElementById(`clue-${word.direction}-${word.number}`);
        if (!clueEl) return;

        const existingBadge = clueEl.querySelector(".solved-tag");
        if (isWordCompleteAndCorrect) {
            clueEl.classList.add("solved-clue");
            if (!existingBadge) {
                const tag = document.createElement("span");
                tag.className = "solved-tag";
                tag.textContent = "✔ Topildi";
                clueEl.appendChild(tag);
            }
        } else {
            clueEl.classList.remove("solved-clue");
            if (existingBadge) existingBadge.remove();
        }
    });
}

// 6. HARF KIRITISH VA KLAVIATURA
function handleCellClick(r, c) {
    if (selectedCell.row === r && selectedCell.col === c) {
        activeDirection = activeDirection === "across" ? "down" : "across";
    }
    selectedCell = { row: r, col: c };

    const matchingWords = placedWords.filter(w => isCellInWord(r, c, w));
    let chosen = matchingWords.find(w => w.direction === activeDirection) || matchingWords[0];

    if (chosen) {
        activeDirection = chosen.direction;
        highlightWord(chosen);
    }
    playTone(460, 0.05);
}

function handleInput(e, r, c) {
    if (!isTimerRunning) {
        startTimer();
    }

    const input = e.target;
    const val = input.value.replace(/[^a-zA-Z]/g, "").toUpperCase();
    input.value = val;

    input.parentElement.classList.remove("correct", "incorrect", "hint-cell");
    saveProgress();
    updateProgressBar();
    checkSolvedWords();
    playTone(600, 0.05);

    if (val.length === 1) {
        moveFocus(r, c, 1);
    }
}

function handleKeyDown(e, r, c) {
    if (e.key === "Backspace" && e.target.value === "") {
        moveFocus(r, c, -1);
    } else if (e.key === "ArrowRight") {
        activeDirection = "across";
        moveFocus(r, c, 1);
    } else if (e.key === "ArrowLeft") {
        activeDirection = "across";
        moveFocus(r, c, -1);
    } else if (e.key === "ArrowDown") {
        activeDirection = "down";
        moveFocus(r, c, 1);
    } else if (e.key === "ArrowUp") {
        activeDirection = "down";
        moveFocus(r, c, -1);
    }
}

function moveFocus(r, c, step) {
    const nextR = activeDirection === "down" ? r + step : r;
    const nextC = activeDirection === "across" ? c + step : c;
    const nextInput = getInputAt(nextR, nextC);

    if (nextInput) {
        nextInput.focus();
        selectedCell = { row: nextR, col: nextC };
    }
}

function isCellInWord(r, c, word) {
    if (word.direction === "across") {
        return r === word.row && c >= word.col && c < word.col + word.answer.length;
    } else {
        return c === word.col && r >= word.row && r < word.row + word.answer.length;
    }
}

function highlightWord(word) {
    activeWordObj = word;
    document.querySelectorAll(".cell").forEach(cell => cell.classList.remove("word-highlight"));
    document.querySelectorAll(".clue-item").forEach(item => item.classList.remove("active-clue"));

    for (let i = 0; i < word.answer.length; i++) {
        const r = word.direction === "down" ? word.row + i : word.row;
        const c = word.direction === "across" ? word.col + i : word.col;
        const cell = document.querySelector(`.cell[data-row="${r}"][data-col="${c}"]`);
        if (cell) cell.classList.add("word-highlight");
    }

    const clueEl = document.getElementById(`clue-${word.direction}-${word.number}`);
    if (clueEl) clueEl.classList.add("active-clue");

    const dirLabel = word.direction === "across" ? "Gorizontal" : "Vertikal";
    activeClueTextEl.textContent = `${word.number}-savol (${dirLabel}): ${word.clue}`;
}

function getInputAt(r, c) {
    return document.querySelector(`input[data-row="${r}"][data-col="${c}"]`);
}

// 7. PODSKAZKA (6 TA HARF, O'ZI TANLAYDI) VA TUGMALAR
function updateHintUI() {
    hintsLeftEl.textContent = hintsRemaining;
    hintBtn.disabled = hintsRemaining <= 0;
}

hintBtn.addEventListener("click", () => {
    if (hintsRemaining <= 0) return;

    const candidates = [];
    for (let r = 0; r < gridMatrix.length; r++) {
        for (let c = 0; c < gridMatrix[r].length; c++) {
            const correctChar = gridMatrix[r][c];
            if (correctChar !== null) {
                const input = getInputAt(r, c);
                if (input && input.value.toUpperCase() !== correctChar) {
                    candidates.push({ r, c, char: correctChar, input });
                }
            }
        }
    }

    if (candidates.length === 0) {
        alert("Barcha kataklar allaqachon toʻgʻri toʻldirilgan!");
        return;
    }

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    picked.input.value = picked.char;
    picked.input.parentElement.classList.remove("incorrect");
    picked.input.parentElement.classList.add("hint-cell");
    picked.input.focus();

    hintsRemaining--;
    updateHintUI();
    saveProgress();
    updateProgressBar();
    checkSolvedWords();
    playTone(760, 0.12, "triangle");
});

document.getElementById("clear-errors-btn").addEventListener("click", () => {
    let cleared = 0;
    for (let r = 0; r < gridMatrix.length; r++) {
        for (let c = 0; c < gridMatrix[r].length; c++) {
            const correctChar = gridMatrix[r][c];
            if (correctChar !== null) {
                const input = getInputAt(r, c);
                if (input && input.value.trim() !== "" && input.value.toUpperCase() !== correctChar) {
                    input.value = "";
                    input.parentElement.classList.remove("incorrect", "correct");
                    cleared++;
                }
            }
        }
    }
    if (cleared > 0) {
        saveProgress();
        updateProgressBar();
        checkSolvedWords();
        playTone(400, 0.08);
    }
});

document.getElementById("check-btn").addEventListener("click", () => {
    let allCorrect = true;
    let totalCells = 0;

    for (let r = 0; r < gridMatrix.length; r++) {
        for (let c = 0; c < gridMatrix[r].length; c++) {
            if (gridMatrix[r][c] !== null) {
                totalCells++;
                const input = getInputAt(r, c);
                const cell = input.parentElement;
                const userChar = input.value.toUpperCase();
                const correctChar = gridMatrix[r][c];

                cell.classList.remove("correct", "incorrect");

                if (userChar === correctChar) {
                    cell.classList.add("correct");
                } else {
                    allCorrect = false;
                    if (userChar !== "") {
                        cell.classList.add("incorrect");
                    }
                }
            }
        }
    }

    checkSolvedWords();

    if (allCorrect && totalCells > 0) {
        stopTimer();
        finalTimeEl.textContent = timerEl.textContent;
        finalVariantEl.textContent = `${currentVariantIndex + 1}-variant`;
        finalHintsEl.textContent = `${hintsRemaining} / ${MAX_HINTS}`;
        winMessageEl.classList.remove("hidden");
        playTone(880, 0.25, "triangle");
    } else {
        playTone(520, 0.09);
    }
});

switchVariantBtn.addEventListener("click", () => {
    currentVariantIndex = (currentVariantIndex + 1) % variants.length;
    initGame();
    playTone(550, 0.08);
});

document.getElementById("reset-btn").addEventListener("click", () => {
    localStorage.removeItem(`crossword_save_v${currentVariantIndex}`);
    initGame();
    playTone(360, 0.1);
});

// 8. LOCALSTORAGE SAQLASH VA YUKLASH
function saveProgress() {
    const cellsData = {};
    document.querySelectorAll(".cell input").forEach(input => {
        if (input.value) {
            cellsData[`${input.dataset.row},${input.dataset.col}`] = input.value.toUpperCase();
        }
    });

    const payload = {
        cells: cellsData,
        hintsRemaining: hintsRemaining
    };
    localStorage.setItem(`crossword_save_v${currentVariantIndex}`, JSON.stringify(payload));
}

function loadProgress() {
    const saved = localStorage.getItem(`crossword_save_v${currentVariantIndex}`);
    if (!saved) return;

    const parsed = JSON.parse(saved);
    if (typeof parsed.hintsRemaining === "number") {
        hintsRemaining = parsed.hintsRemaining;
        updateHintUI();
    }

    const cellsData = parsed.cells || parsed;
    Object.keys(cellsData).forEach(key => {
        const [r, c] = key.split(",");
        const input = getInputAt(r, c);
        if (input) input.value = cellsData[key];
    });
}

// 9. TAYMER BOSHQARUVI (START, STOP VA RESTART)
function startTimer() {
    if (isTimerRunning) return;
    isTimerRunning = true;
    startTimerBtn.textContent = "⏳ Ishlamoqda...";
    startTimerBtn.disabled = true;

    timerInterval = setInterval(() => {
        timerSeconds++;
        updateTimerDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isTimerRunning = false;
    startTimerBtn.textContent = "▶ Boshlash";
    startTimerBtn.disabled = false;
}

function resetTimer() {
    stopTimer();
    timerSeconds = 0;
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const secs = String(timerSeconds % 60).padStart(2, "0");
    timerEl.textContent = `${mins}:${secs}`;
}

startTimerBtn.addEventListener("click", startTimer);
stopTimerBtn.addEventListener("click", stopTimer);
restartTimerBtn.addEventListener("click", () => {
    resetTimer();
    startTimer();
});

// 10. KOMPYUTERLAR: GULDAN KUKUN OLISH -> DARAXTGA KIRIB TASHLASH + ASAL KO'RSATKICHI
document.addEventListener("mousemove", (e) => {
    mousePos.x = e.clientX;
    mousePos.y = e.clientY;
});

function addHoneyToTree(amount = 5) {
    honeyLevel += amount;
    if (honeyLevel > 100) {
        honeyLevel = 10;
    }
    honeyPercentEl.textContent = `${honeyLevel}%`;
    honeyMeterFillEl.style.width = `${honeyLevel}%`;
}

function initBeesAnimation() {
    const garden = document.getElementById("bee-garden");
    const flowers = document.querySelectorAll(".flower");
    const treeEl = document.getElementById("hive-tree");
    const beeCount = 5;

    for (let i = 0; i < beeCount; i++) {
        const beeEl = document.createElement("div");
        beeEl.className = "bee";
        beeEl.textContent = "💻";
        garden.appendChild(beeEl);

        const bee = {
            el: beeEl,
            x: Math.random() * window.innerWidth,
            y: 60 + Math.random() * (window.innerHeight * 0.55),
            targetX: 0,
            targetY: 0,
            speed: 1.75 + Math.random() * 1.1,
            state: "toFlower",
            actionTimer: 0,
            currentFlower: null
        };

        function setTargetToFlower() {
            if (flowers.length === 0) return;

            let chosenFlower = flowers[Math.floor(Math.random() * flowers.length)];
            if (mousePos.y && mousePos.y > window.innerHeight - 110) {
                flowers.forEach(f => {
                    const fRect = f.getBoundingClientRect();
                    if (Math.abs(mousePos.x - (fRect.left + fRect.width / 2)) < 45) {
                        chosenFlower = f;
                    }
                });
            }

            bee.currentFlower = chosenFlower;
            const rect = chosenFlower.getBoundingClientRect();
            bee.targetX = rect.left + rect.width / 2 - 14;
            bee.targetY = rect.top - 12;
            bee.state = "toFlower";
        }

        function setTargetToTree() {
            const rect = treeEl.getBoundingClientRect();
            bee.targetX = rect.left + rect.width / 2 - 16;
            bee.targetY = rect.top + rect.height * 0.35;
            bee.state = "toTree";
        }

        function spawnPollen(x, y) {
            const dot = document.createElement("div");
            dot.className = "pollen-sparkle";
            dot.style.left = `${x + 12}px`;
            dot.style.top = `${y + 12}px`;
            garden.appendChild(dot);
            setTimeout(() => dot.remove(), 1000);
        }

        function animateBee() {
            if (bee.state === "collecting") {
                bee.actionTimer--;
                const buzz = Math.sin(bee.actionTimer * 0.5) * 3;
                bee.el.style.transform = `translate(${bee.x}px, ${bee.y + buzz}px)`;

                if (bee.actionTimer % 20 === 0) {
                    spawnPollen(bee.x, bee.y);
                }

                if (bee.actionTimer <= 0) {
                    if (bee.currentFlower) {
                        bee.currentFlower.classList.remove("pollinating");
                    }
                    setTargetToTree();
                }
            } else if (bee.state === "dropping") {
                bee.actionTimer--;
                const wiggle = Math.cos(bee.actionTimer * 0.6) * 4;
                bee.el.style.opacity = "0.75";
                bee.el.style.transform = `translate(${bee.x + wiggle}px, ${bee.y}px) scale(0.85)`;

                if (bee.actionTimer % 16 === 0) {
                    spawnPollen(bee.x, bee.y);
                }

                if (bee.actionTimer <= 0) {
                    bee.el.style.opacity = "1";
                    treeEl.classList.remove("receiving-pollen");
                    addHoneyToTree(5);
                    setTargetToFlower();
                }
            } else {
                const dx = bee.targetX - bee.x;
                const dy = bee.targetY - bee.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 12) {
                    if (bee.state === "toFlower") {
                        bee.state = "collecting";
                        bee.actionTimer = 85;
                        if (bee.currentFlower) {
                            bee.currentFlower.classList.add("pollinating");
                        }
                    } else if (bee.state === "toTree") {
                        bee.state = "dropping";
                        bee.actionTimer = 75;
                        treeEl.classList.add("receiving-pollen");
                    }
                } else {
                    bee.x += (dx / dist) * bee.speed;
                    bee.y += (dy / dist) * bee.speed;
                    const flip = dx > 0 ? -1 : 1;
                    bee.el.style.transform = `translate(${bee.x}px, ${bee.y}px) scaleX(${flip})`;
                }
            }
            requestAnimationFrame(animateBee);
        }

        setTargetToFlower();
        animateBee();
    }
}

initGame();
initBeesAnimation();