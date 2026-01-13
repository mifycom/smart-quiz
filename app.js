/* ============================================
   SMART QUIZ - LOGIC GAME CHÍNH
   Xử lý tất cả tương tác và logic của game
   Bao gồm: Menu chính, Quiz Game, Flashcard
   ============================================ */

// ==================== BIẾN STATE TOÀN CỤC ====================
/**
 * Lưu trữ trạng thái hiện tại của game
 */
const gameState = {
    // Cài đặt game
    selectedSubject: null,
    numberOfTeams: 3,
    gameMode: 'classic',        // 'classic' (chỉ câu hỏi) hoặc 'powerup' (có ô đặc biệt)

    // Wizard step (1-4)
    wizardStep: 1,

    // Trạng thái game
    currentTeam: 0,
    teams: [],
    tiles: [],
    currentTile: null,
    currentQuestion: null,

    // Thống kê
    totalQuestions: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    tilesOpened: 0
};

/**
 * Lưu trữ trạng thái Flashcard
 */
const fcState = {
    selectedSubject: null,      // Môn học được chọn
    selectedSet: null,          // Bộ câu hỏi được chọn (1-5)
    cards: [],                  // Mảng các thẻ
    displayCards: [],           // Mảng thẻ đang hiển thị (có thể xáo trộn)
    currentIndex: 0,            // Index thẻ hiện tại
    isFlipped: false            // Trạng thái lật thẻ
};

// ==================== CÁC HẰNG SỐ ====================
const POWERUP_COUNT = 6;    // Số ô chức năng trong chế độ May Mắn

// Số ô theo số đội/người chơi
const TILES_BY_TEAM = {
    1: 12,  // Solo = 12 ô
    2: 16,  // 2 đội = 16 ô (8 ô/đội)
    3: 18,  // 3 đội = 18 ô (6 ô/đội)
    4: 24   // 4 đội = 24 ô (6 ô/đội)
};

// Lấy tổng số ô theo số đội
function getTotalTiles() {
    return TILES_BY_TEAM[gameState.numberOfTeams] || 18;
}

// Màu sắc ngẫu nhiên cho các ô - tạo yếu tố bất ngờ
const TILE_COLORS = [
    'tile-blue', 'tile-green', 'tile-yellow', 'tile-red', 'tile-purple',
    'tile-orange', 'tile-pink', 'tile-cyan', 'tile-teal', 'tile-indigo'
];

// ==================== DOM ELEMENTS ====================
const elements = {
    // Main Menu
    mainMenu: document.getElementById('main-menu'),
    flashcardModeBtn: document.getElementById('flashcard-mode-btn'),
    quizModeBtn: document.getElementById('quiz-mode-btn'),

    // Quiz Home Screen
    homeScreen: document.getElementById('home-screen'),
    subjectBtns: document.querySelectorAll('.subject-btn'),
    teamBtns: document.querySelectorAll('.team-btn'),
    teamNamesContainer: document.getElementById('team-names-inputs'),
    gameModeBtns: document.querySelectorAll('.game-mode-btn'),
    startGameBtn: document.getElementById('start-game-btn'),
    backToMenuBtn: document.getElementById('back-to-menu-btn'),

    // Game Screen
    gameScreen: document.getElementById('game-screen'),
    subjectIcon: document.getElementById('subject-icon'),
    subjectName: document.getElementById('subject-name'),
    currentTeamName: document.getElementById('current-team-name'),
    teamScores: document.getElementById('team-scores'),
    tilesGrid: document.getElementById('tiles-grid'),
    backHomeBtn: document.getElementById('back-home-btn'),
    endGameBtn: document.getElementById('end-game-btn'),

    // Question Modal
    questionModal: document.getElementById('question-modal'),
    questionNumber: document.getElementById('question-number'),
    questionPoints: document.getElementById('question-points'),
    questionText: document.getElementById('question-text'),
    answerBtns: document.querySelectorAll('.answer-btn'),
    resultDisplay: document.getElementById('result-display'),
    resultIcon: document.getElementById('result-icon'),
    resultText: document.getElementById('result-text'),
    pointsEarned: document.getElementById('points-earned'),
    continueBtn: document.getElementById('continue-btn'),

    // Power-up Modal
    powerupModal: document.getElementById('powerup-modal'),
    powerupIcon: document.getElementById('powerup-icon'),
    powerupTitle: document.getElementById('powerup-title'),
    powerupDescription: document.getElementById('powerup-description'),
    powerupEffect: document.getElementById('powerup-effect'),
    powerupContinueBtn: document.getElementById('powerup-continue-btn'),

    // Confirm Modal
    confirmModal: document.getElementById('confirm-modal'),
    confirmIcon: document.getElementById('confirm-icon'),
    confirmTitle: document.getElementById('confirm-title'),
    confirmMessage: document.getElementById('confirm-message'),
    confirmCancelBtn: document.getElementById('confirm-cancel-btn'),
    confirmOkBtn: document.getElementById('confirm-ok-btn'),

    // Result Screen
    resultScreen: document.getElementById('result-screen'),
    rankingList: document.getElementById('ranking-list'),
    statsGrid: document.getElementById('stats-grid'),
    playAgainBtn: document.getElementById('play-again-btn'),
    newGameBtn: document.getElementById('new-game-btn'),

    // Flashcard Home
    fcHome: document.getElementById('flashcard-home'),
    fcSubjects: document.getElementById('fc-subjects'),
    fcBackMenuBtn: document.getElementById('fc-back-menu-btn'),

    // Flashcard Sets
    fcSetsScreen: document.getElementById('flashcard-sets'),
    fcSetSubjectIcon: document.getElementById('fc-set-subject-icon'),
    fcSetSubjectName: document.getElementById('fc-set-subject-name'),
    fcSets: document.getElementById('fc-sets'),
    fcBackSubjectsBtn: document.getElementById('fc-back-subjects-btn'),

    // Flashcard Study
    fcStudy: document.getElementById('flashcard-study'),
    fcBackBtn: document.getElementById('fc-back-btn'),
    fcSubjectIcon: document.getElementById('fc-subject-icon'),
    fcSubjectName: document.getElementById('fc-subject-name'),
    fcCurrentIndex: document.getElementById('fc-current-index'),
    fcTotalCards: document.getElementById('fc-total-cards'),
    fcMasteredCount: document.getElementById('fc-mastered-count'),
    fcReviewCount: document.getElementById('fc-review-count'),
    fcProgressBar: document.getElementById('fc-progress-bar'),
    fcShuffleBtn: document.getElementById('fc-shuffle-btn'),
    fcResetBtn: document.getElementById('fc-reset-btn'),
    fcCard: document.getElementById('fc-card'),
    fcQuestion: document.getElementById('fc-question'),
    fcAnswer: document.getElementById('fc-answer'),
    fcCardStatus: document.getElementById('fc-card-status'),
    fcPrevBtn: document.getElementById('fc-prev-btn'),
    fcNextBtn: document.getElementById('fc-next-btn'),
    fcReviewBtn: document.getElementById('fc-review-btn'),
    fcMasteredBtn: document.getElementById('fc-mastered-btn')
};

// ==================== KHỞI TẠO ỨNG DỤNG ====================
function initApp() {
    console.log('📚 Học Tập Vui Vẻ đang khởi tạo...');
    setupEventListeners();
    renderTeamNameInputs(); // Render ô nhập tên đội ban đầu
    console.log('✅ Ứng dụng đã sẵn sàng!');
}

// ==================== ĐĂNG KÝ SỰ KIỆN ====================
function setupEventListeners() {
    // === MAIN MENU ===
    elements.flashcardModeBtn.addEventListener('click', () => {
        showScreen('flashcard-home');
        renderFcSubjects();
    });

    elements.quizModeBtn.addEventListener('click', () => {
        resetWizard();
        showScreen('home');
    });

    // === WIZARD NAVIGATION ===
    document.querySelectorAll('.wizard-prev').forEach(btn => {
        btn.addEventListener('click', wizardPrev);
    });

    document.querySelectorAll('.wizard-next').forEach(btn => {
        btn.addEventListener('click', wizardNext);
    });

    // === QUIZ HOME ===
    elements.subjectBtns.forEach(btn => {
        btn.addEventListener('click', () => selectSubject(btn));
    });

    elements.teamBtns.forEach(btn => {
        btn.addEventListener('click', () => selectTeamCount(btn));
    });

    elements.gameModeBtns.forEach(btn => {
        btn.addEventListener('click', () => selectGameMode(btn));
    });

    elements.startGameBtn.addEventListener('click', startGame);

    elements.backToMenuBtn.addEventListener('click', () => {
        resetWizard();
        showScreen('main-menu');
    });

    // === QUIZ GAME ===
    elements.backHomeBtn.addEventListener('click', async () => {
        const confirmed = await showConfirm({
            icon: '🏠',
            title: 'Quay về trang chủ?',
            message: 'Tiến độ game hiện tại sẽ bị mất. Bạn có chắc chắn muốn quay về?',
            okText: 'Quay về',
            cancelText: 'Ở lại',
            danger: true
        });
        if (confirmed) {
            showScreen('home');
        }
    });

    elements.endGameBtn.addEventListener('click', async () => {
        const confirmed = await showConfirm({
            icon: '🏁',
            title: 'Kết thúc trận đấu?',
            message: 'Bạn có chắc chắn muốn kết thúc trận đấu và xem kết quả?',
            okText: 'Kết thúc',
            cancelText: 'Tiếp tục chơi'
        });
        if (confirmed) {
            endGame();
        }
    });

    // === QUESTION MODAL ===
    elements.answerBtns.forEach(btn => {
        btn.addEventListener('click', () => selectAnswer(btn));
    });

    elements.continueBtn.addEventListener('click', closeQuestionModal);

    // === POWER-UP MODAL ===
    elements.powerupContinueBtn.addEventListener('click', closePowerupModal);

    // === RESULT SCREEN ===
    elements.playAgainBtn.addEventListener('click', () => {
        showScreen('game');
        initializeGame();
    });

    elements.newGameBtn.addEventListener('click', () => {
        resetGameState();
        showScreen('main-menu');
    });

    // === FLASHCARD HOME ===
    elements.fcBackMenuBtn.addEventListener('click', () => {
        showScreen('main-menu');
    });

    // === FLASHCARD SETS ===
    elements.fcBackSubjectsBtn.addEventListener('click', () => {
        showScreen('flashcard-home');
    });

    // === FLASHCARD STUDY ===
    elements.fcBackBtn.addEventListener('click', () => {
        // Render lại danh sách bộ để cập nhật tiến độ
        renderFcSets();
        showScreen('flashcard-sets');
    });

    elements.fcCard.addEventListener('click', toggleFlipCard);

    elements.fcPrevBtn.addEventListener('click', fcPrevCard);
    elements.fcNextBtn.addEventListener('click', fcNextCard);

    elements.fcShuffleBtn.addEventListener('click', fcShuffleCards);
    elements.fcResetBtn.addEventListener('click', fcResetCards);

    elements.fcReviewBtn.addEventListener('click', () => fcMarkCard('review'));
    elements.fcMasteredBtn.addEventListener('click', () => fcMarkCard('mastered'));
}

// ==================== ĐIỀU KHIỂN MÀN HÌNH ====================
function showScreen(screenName) {
    // Ẩn tất cả
    elements.mainMenu.classList.remove('active');
    elements.homeScreen.classList.remove('active');
    elements.gameScreen.classList.remove('active');
    elements.resultScreen.classList.remove('active');
    elements.fcHome.classList.remove('active');
    elements.fcSetsScreen.classList.remove('active');
    elements.fcStudy.classList.remove('active');

    // Hiện màn hình được chọn
    switch (screenName) {
        case 'main-menu':
            elements.mainMenu.classList.add('active');
            break;
        case 'home':
            elements.homeScreen.classList.add('active');
            break;
        case 'game':
            elements.gameScreen.classList.add('active');
            break;
        case 'result':
            elements.resultScreen.classList.add('active');
            break;
        case 'flashcard-home':
            elements.fcHome.classList.add('active');
            break;
        case 'flashcard-sets':
            elements.fcSetsScreen.classList.add('active');
            break;
        case 'flashcard-study':
            elements.fcStudy.classList.add('active');
            break;
    }
}

// ==================== WIZARD - ĐIỀU KHIỂN CÁC BƯỚC ====================
/**
 * Chuyển đến bước wizard được chỉ định
 */
function goToWizardStep(step) {
    gameState.wizardStep = step;

    // Cập nhật progress bar
    document.querySelectorAll('.wizard-step').forEach((el, index) => {
        const stepNum = index + 1;
        el.classList.remove('active', 'completed');
        if (stepNum < step) {
            el.classList.add('completed');
        } else if (stepNum === step) {
            el.classList.add('active');
        }
    });

    // Cập nhật các đường nối
    document.querySelectorAll('.wizard-line').forEach((line, index) => {
        if (index < step - 1) {
            line.classList.add('completed');
        } else {
            line.classList.remove('completed');
        }
    });

    // Hiện nội dung tương ứng
    document.querySelectorAll('.wizard-content').forEach(content => {
        content.classList.remove('active');
    });
    const activeContent = document.querySelector(`.wizard-content.step-${step}`);
    if (activeContent) {
        activeContent.classList.add('active');
    }

    playSound('click');
}

/**
 * Chuyển sang bước tiếp theo
 */
function wizardNext() {
    if (gameState.wizardStep < 4) {
        goToWizardStep(gameState.wizardStep + 1);
    }
}

/**
 * Quay lại bước trước
 */
function wizardPrev() {
    if (gameState.wizardStep > 1) {
        goToWizardStep(gameState.wizardStep - 1);
    }
}

/**
 * Reset wizard về bước 1
 */
function resetWizard() {
    gameState.wizardStep = 1;
    gameState.selectedSubject = null;
    gameState.numberOfTeams = 3;
    gameState.gameMode = 'classic';

    // Reset UI
    elements.subjectBtns.forEach(b => b.classList.remove('selected'));
    elements.teamBtns.forEach(b => b.classList.remove('active'));
    elements.gameModeBtns.forEach(b => {
        b.classList.remove('active');
        if (b.dataset.mode === 'classic') b.classList.add('active');
    });

    goToWizardStep(1);
}

// ==================== QUIZ - XỬ LÝ TRANG CHỦ ====================
function selectSubject(btn) {
    elements.subjectBtns.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    gameState.selectedSubject = btn.dataset.subject;

    // Tự động chuyển sang bước 2
    setTimeout(() => wizardNext(), 300);
}

function selectTeamCount(btn) {
    elements.teamBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.numberOfTeams = parseInt(btn.dataset.teams);
    renderTeamNameInputs(); // Cập nhật số ô nhập tên

    // Tự động chuyển sang bước 3
    setTimeout(() => wizardNext(), 300);
}

// ==================== QUIZ - NHẬP TÊN ĐỘI/NGƯỜI CHƠI ====================
/**
 * Render các ô input nhập tên dựa trên số đội/người chơi được chọn
 */
function renderTeamNameInputs() {
    elements.teamNamesContainer.innerHTML = '';
    const teamNamesTitle = document.getElementById('team-names-title');

    // Chế độ Solo
    if (gameState.numberOfTeams === 1) {
        if (teamNamesTitle) teamNamesTitle.textContent = '✏️ Tên Người Chơi';
        const inputGroup = document.createElement('div');
        inputGroup.className = 'team-name-input-group solo-input';
        inputGroup.innerHTML = `
            <div class="team-color color-solo">🎯</div>
            <input
                type="text"
                class="team-name-input"
                id="team-name-0"
                placeholder="Nhập tên của bạn..."
                maxlength="20"
            >
        `;
        elements.teamNamesContainer.appendChild(inputGroup);
        return;
    }

    // Chế độ đội
    if (teamNamesTitle) teamNamesTitle.textContent = '✏️ Đặt Tên Các Đội';
    for (let i = 0; i < gameState.numberOfTeams; i++) {
        const inputGroup = document.createElement('div');
        inputGroup.className = 'team-name-input-group';
        inputGroup.innerHTML = `
            <div class="team-color color-${i + 1}">${i + 1}</div>
            <input
                type="text"
                class="team-name-input"
                id="team-name-${i}"
                placeholder="Nhập tên Đội ${i + 1}..."
                maxlength="20"
            >
        `;
        elements.teamNamesContainer.appendChild(inputGroup);
    }
}

/**
 * Lấy tên các đội/người chơi từ input
 * @returns {Array} Mảng tên
 */
function getTeamNames() {
    const names = [];

    // Chế độ Solo
    if (gameState.numberOfTeams === 1) {
        const input = document.getElementById('team-name-0');
        const name = input && input.value.trim() ? input.value.trim() : 'Người chơi';
        names.push(name);
        return names;
    }

    // Chế độ đội
    for (let i = 0; i < gameState.numberOfTeams; i++) {
        const input = document.getElementById(`team-name-${i}`);
        const name = input && input.value.trim() ? input.value.trim() : `Đội ${i + 1}`;
        names.push(name);
    }
    return names;
}

function selectGameMode(btn) {
    elements.gameModeBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gameState.gameMode = btn.dataset.mode;
    playSound('click');
}

// ==================== QUIZ - BẮT ĐẦU GAME ====================
/**
 * Kiểm tra điều kiện và bắt đầu game
 * Nếu chưa đủ điều kiện, hiển thị lý do
 */
function startGame() {
    const requirements = [];

    // Kiểm tra đã chọn môn học chưa
    if (!gameState.selectedSubject) {
        requirements.push({
            icon: '📚',
            text: 'Chưa chọn môn học',
            action: () => goToWizardStep(1)
        });
    }

    // Kiểm tra đã chọn số đội chưa (mặc định là 3, nên luôn có giá trị)
    // Nhưng ta kiểm tra xem người dùng đã chủ động chọn chưa
    const hasTeamSelection = document.querySelector('.team-btn.active') !== null;
    if (!hasTeamSelection) {
        requirements.push({
            icon: '👥',
            text: 'Chưa chọn số đội/chế độ chơi',
            action: () => goToWizardStep(2)
        });
    }

    // Nếu có yêu cầu chưa hoàn thành, hiển thị
    if (requirements.length > 0) {
        showStartRequirements(requirements);
        playSound('wrong');
        return;
    }

    // Đủ điều kiện - bắt đầu game
    hideStartRequirements();
    showScreen('game');
    initializeGame();
    playSound('start');
}

/**
 * Hiển thị các yêu cầu chưa hoàn thành
 */
function showStartRequirements(requirements) {
    const container = document.getElementById('start-requirements');
    if (!container) return;

    container.innerHTML = `
        <div class="requirements-header">
            <span class="requirements-icon">⚠️</span>
            <span class="requirements-title">Chưa đủ điều kiện bắt đầu</span>
        </div>
        <ul class="requirements-list">
            ${requirements.map(req => `
                <li class="requirement-item" onclick="(${req.action.toString()})()">
                    <span class="req-icon">${req.icon}</span>
                    <span class="req-text">${req.text}</span>
                    <span class="req-action">Chọn ngay →</span>
                </li>
            `).join('')}
        </ul>
    `;
    container.classList.remove('hidden');
}

/**
 * Ẩn thông báo yêu cầu
 */
function hideStartRequirements() {
    const container = document.getElementById('start-requirements');
    if (container) {
        container.classList.add('hidden');
    }
}

function initializeGame() {
    gameState.currentTeam = 0;
    gameState.totalQuestions = 0;
    gameState.correctAnswers = 0;
    gameState.wrongAnswers = 0;
    gameState.tilesOpened = 0;

    initializeTeams();
    initializeTiles();
    updateGameHeader();
    renderScoreboard();
    renderTilesGrid();
}

function initializeTeams() {
    gameState.teams = [];
    const teamNames = getTeamNames(); // Lấy tên đội từ input

    for (let i = 0; i < gameState.numberOfTeams; i++) {
        gameState.teams.push({
            id: i,
            name: teamNames[i],
            score: 0,
            correctAnswers: 0,
            wrongAnswers: 0
        });
    }
}

function initializeTiles() {
    gameState.tiles = [];

    // Lấy tổng số ô dựa trên số đội
    const totalTiles = getTotalTiles();

    // Số ô power-up phụ thuộc vào chế độ game
    const powerupCount = gameState.gameMode === 'powerup' ? POWERUP_COUNT : 0;
    const questionCount = totalTiles - powerupCount;

    // Tạo mảng màu ngẫu nhiên cho tất cả các ô (nhân đôi để đủ màu)
    const colorPool = [];
    while (colorPool.length < totalTiles) {
        colorPool.push(...TILE_COLORS);
    }
    const shuffledColors = shuffleArray(colorPool);

    // Lấy câu hỏi ngẫu nhiên
    const questions = getRandomQuestions(gameState.selectedSubject, questionCount);

    questions.forEach((q, index) => {
        gameState.tiles.push({
            id: index,
            type: 'question',
            question: q,
            opened: false,
            cssClass: shuffledColors[index % shuffledColors.length]
        });
    });

    // Chỉ thêm power-up nếu ở chế độ "May Mắn"
    if (gameState.gameMode === 'powerup') {
        const powerups = shuffleArray([...powerUpTypes]);
        for (let i = 0; i < powerupCount; i++) {
            const powerup = powerups[i % powerups.length];
            gameState.tiles.push({
                id: questionCount + i,
                type: 'powerup',
                powerup: powerup,
                opened: false,
                cssClass: shuffledColors[(questionCount + i) % shuffledColors.length]
            });
        }
    }

    gameState.tiles = shuffleArray(gameState.tiles);
    gameState.tiles.forEach((tile, index) => {
        tile.displayNumber = index + 1;
    });
}

// ==================== QUIZ - RENDER GIAO DIỆN ====================
function updateGameHeader() {
    const subject = subjectInfo[gameState.selectedSubject];
    elements.subjectIcon.textContent = subject.icon;
    elements.subjectName.textContent = subject.name;
    updateCurrentTeamDisplay();
}

function updateCurrentTeamDisplay() {
    const team = gameState.teams[gameState.currentTeam];
    // Ẩn phần "Lượt của" nếu chơi solo
    const currentTeamEl = document.querySelector('.current-team');
    if (gameState.numberOfTeams === 1) {
        currentTeamEl.innerHTML = `🎯 <span id="current-team-name">${team.name}</span>`;
    } else {
        currentTeamEl.innerHTML = `Lượt của: <span id="current-team-name">${team.name}</span>`;
    }
}

function renderScoreboard() {
    elements.teamScores.innerHTML = '';

    // Chế độ Solo - hiển thị điểm đơn giản
    if (gameState.numberOfTeams === 1) {
        const team = gameState.teams[0];
        const card = document.createElement('div');
        card.className = 'team-score-card solo-score active-turn';
        card.innerHTML = `
            <div class="team-name">🎯 Điểm của bạn</div>
            <div class="team-points">${team.score}</div>
        `;
        elements.teamScores.appendChild(card);
        return;
    }

    // Chế độ đội
    gameState.teams.forEach((team, index) => {
        const card = document.createElement('div');
        card.className = `team-score-card team-${index + 1}`;
        if (index === gameState.currentTeam) {
            card.classList.add('active-turn');
        }
        card.innerHTML = `
            <div class="team-name">${team.name}</div>
            <div class="team-points">${team.score}</div>
        `;
        elements.teamScores.appendChild(card);
    });
}

function renderTilesGrid() {
    elements.tilesGrid.innerHTML = '';
    gameState.tiles.forEach((tile, index) => {
        const tileEl = document.createElement('button');
        tileEl.className = `tile ${tile.cssClass}`;
        tileEl.dataset.index = index;

        if (tile.opened) {
            tileEl.classList.add('opened');
            tileEl.textContent = '';
        } else {
            tileEl.textContent = tile.displayNumber;
        }

        tileEl.addEventListener('click', () => handleTileClick(index));
        elements.tilesGrid.appendChild(tileEl);
    });
}

// ==================== QUIZ - XỬ LÝ CLICK Ô ====================
function handleTileClick(index) {
    const tile = gameState.tiles[index];
    if (tile.opened) return;

    gameState.currentTile = tile;
    playSound('flip');

    if (tile.type === 'question') {
        showQuestionModal(tile);
    } else if (tile.type === 'powerup') {
        showPowerupModal(tile);
    }
}

// ==================== QUIZ - MODAL CÂU HỎI ====================
function showQuestionModal(tile) {
    const question = tile.question;
    gameState.currentQuestion = question;
    gameState.totalQuestions++;

    elements.questionNumber.textContent = `Câu hỏi #${gameState.totalQuestions}`;
    elements.questionPoints.textContent = `+${question.points} điểm`;
    elements.questionText.textContent = question.question;

    const answerKeys = ['A', 'B', 'C', 'D'];
    elements.answerBtns.forEach((btn, i) => {
        const key = answerKeys[i];
        btn.dataset.answer = key;
        btn.querySelector('.answer-text').textContent = question.answers[key];
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });

    elements.resultDisplay.classList.add('hidden');
    elements.continueBtn.classList.add('hidden');
    elements.questionModal.classList.add('active');
}

function selectAnswer(btn) {
    const selectedAnswer = btn.dataset.answer;
    const correctAnswer = gameState.currentQuestion.correct;
    const isCorrect = selectedAnswer === correctAnswer;
    const points = gameState.currentQuestion.points;

    elements.answerBtns.forEach(b => b.disabled = true);
    btn.classList.add(isCorrect ? 'correct' : 'wrong');

    if (!isCorrect) {
        elements.answerBtns.forEach(b => {
            if (b.dataset.answer === correctAnswer) {
                b.classList.add('correct');
            }
        });
    }

    const currentTeam = gameState.teams[gameState.currentTeam];
    if (isCorrect) {
        currentTeam.score += points;
        currentTeam.correctAnswers++;
        gameState.correctAnswers++;
        playSound('correct');
    } else {
        currentTeam.wrongAnswers++;
        gameState.wrongAnswers++;
        playSound('wrong');
    }

    showAnswerResult(isCorrect, points);
    renderScoreboard();
}

function showAnswerResult(isCorrect, points) {
    if (isCorrect) {
        elements.resultIcon.textContent = '✓';
        elements.resultIcon.className = 'result-icon correct';
        elements.resultText.textContent = 'Chính xác!';
        elements.pointsEarned.textContent = `+${points} điểm`;
        elements.pointsEarned.className = 'points-earned positive';
    } else {
        elements.resultIcon.textContent = '✗';
        elements.resultIcon.className = 'result-icon wrong';
        elements.resultText.textContent = 'Sai rồi!';
        elements.pointsEarned.textContent = '+0 điểm';
        elements.pointsEarned.className = 'points-earned negative';
    }

    elements.resultDisplay.classList.remove('hidden');
    elements.continueBtn.classList.remove('hidden');
}

function closeQuestionModal() {
    gameState.currentTile.opened = true;
    gameState.tilesOpened++;
    elements.questionModal.classList.remove('active');
    renderTilesGrid();
    nextTeam();
    checkGameEnd();
}

// ==================== QUIZ - MODAL POWER-UP ====================
function showPowerupModal(tile) {
    const powerup = tile.powerup;
    const currentTeam = gameState.teams[gameState.currentTeam];
    const isSolo = gameState.numberOfTeams === 1;

    elements.powerupIcon.textContent = powerup.icon;
    elements.powerupTitle.textContent = powerup.title;

    let effectText = '';
    let effectClass = powerup.effectType;
    let description = powerup.description;

    switch (powerup.type) {
        case 'double':
            const doubledPoints = currentTeam.score;
            currentTeam.score *= 2;
            effectText = isSolo
                ? `Điểm: ${doubledPoints} → ${currentTeam.score}!`
                : `${currentTeam.name}: ${doubledPoints} → ${currentTeam.score} điểm!`;
            playSound('powerup');
            break;
        case 'minus':
            currentTeam.score = Math.max(0, currentTeam.score - 5);
            effectText = isSolo
                ? `Bạn bị trừ 5 điểm!`
                : `${currentTeam.name} bị trừ 5 điểm!`;
            playSound('wrong');
            break;
        case 'swap':
            // Solo: chuyển thành bonus thay vì swap
            if (isSolo) {
                currentTeam.score += 5;
                description = 'May mắn! Bạn được cộng 5 điểm!';
                effectText = '+5 điểm!';
                effectClass = 'positive';
            } else {
                const otherTeams = gameState.teams.filter((t, i) => i !== gameState.currentTeam);
                if (otherTeams.length > 0) {
                    const randomTeam = otherTeams[Math.floor(Math.random() * otherTeams.length)];
                    const tempScore = currentTeam.score;
                    currentTeam.score = randomTeam.score;
                    randomTeam.score = tempScore;
                    effectText = `${currentTeam.name} tráo điểm với ${randomTeam.name}!`;
                }
            }
            playSound('powerup');
            break;
        case 'bonus':
            currentTeam.score += 10;
            effectText = isSolo
                ? `+10 điểm!`
                : `${currentTeam.name} được cộng 10 điểm!`;
            playSound('powerup');
            break;
        case 'steal':
            // Solo: chuyển thành bonus thay vì steal
            if (isSolo) {
                currentTeam.score += 5;
                description = 'May mắn! Bạn được cộng 5 điểm!';
                effectText = '+5 điểm!';
                effectClass = 'positive';
            } else {
                const opponents = gameState.teams.filter((t, i) => i !== gameState.currentTeam);
                if (opponents.length > 0) {
                    const highestTeam = opponents.reduce((max, t) => t.score > max.score ? t : max, opponents[0]);
                    const stealAmount = Math.min(5, highestTeam.score);
                    highestTeam.score -= stealAmount;
                    currentTeam.score += stealAmount;
                    effectText = `${currentTeam.name} cướp ${stealAmount} điểm từ ${highestTeam.name}!`;
                }
            }
            playSound('powerup');
            break;
        case 'reset':
            // Solo: random bonus hoặc penalty
            if (isSolo) {
                const randomBonus = Math.random() > 0.5;
                if (randomBonus) {
                    currentTeam.score += 8;
                    description = 'May mắn! Bạn được cộng 8 điểm!';
                    effectText = '+8 điểm!';
                    effectClass = 'positive';
                } else {
                    currentTeam.score = Math.max(0, currentTeam.score - 3);
                    description = 'Không may! Bạn bị trừ 3 điểm!';
                    effectText = '-3 điểm!';
                    effectClass = 'negative';
                }
            } else {
                const scores = gameState.teams.map(t => t.score);
                const shuffledScores = shuffleArray([...scores]);
                gameState.teams.forEach((t, i) => {
                    t.score = shuffledScores[i];
                });
                effectText = `Điểm của tất cả các đội đã được xáo trộn!`;
            }
            playSound('powerup');
            break;
    }

    elements.powerupDescription.textContent = description;
    elements.powerupEffect.textContent = effectText;
    elements.powerupEffect.className = `powerup-effect ${effectClass}`;
    renderScoreboard();
    elements.powerupModal.classList.add('active');
}

function closePowerupModal() {
    gameState.currentTile.opened = true;
    gameState.tilesOpened++;
    elements.powerupModal.classList.remove('active');
    renderTilesGrid();
    nextTeam();
    checkGameEnd();
}

// ==================== QUIZ - QUẢN LÝ LƯỢT CHƠI ====================
function nextTeam() {
    // Solo mode - không cần chuyển lượt
    if (gameState.numberOfTeams === 1) {
        return;
    }
    gameState.currentTeam = (gameState.currentTeam + 1) % gameState.numberOfTeams;
    updateCurrentTeamDisplay();
    renderScoreboard();
}

function checkGameEnd() {
    if (gameState.tilesOpened >= getTotalTiles()) {
        endGame();
    }
}

// ==================== QUIZ - KẾT THÚC GAME ====================
function endGame() {
    playSound('end');
    renderRanking();
    renderStats();
    showScreen('result');
}

function renderRanking() {
    elements.rankingList.innerHTML = '';

    // Chế độ Solo - hiển thị kết quả cá nhân
    if (gameState.numberOfTeams === 1) {
        const team = gameState.teams[0];
        const rankItem = document.createElement('div');
        rankItem.className = 'ranking-item solo-result rank-1';

        // Đánh giá dựa trên tỷ lệ đúng
        const accuracy = gameState.totalQuestions > 0
            ? Math.round((gameState.correctAnswers / gameState.totalQuestions) * 100)
            : 0;
        let badge = '🎯';
        let message = '';
        if (accuracy >= 90) {
            badge = '🏆';
            message = 'Xuất sắc!';
        } else if (accuracy >= 70) {
            badge = '🌟';
            message = 'Giỏi lắm!';
        } else if (accuracy >= 50) {
            badge = '👍';
            message = 'Khá tốt!';
        } else {
            badge = '💪';
            message = 'Cố gắng hơn nhé!';
        }

        rankItem.innerHTML = `
            <div class="rank-badge">${badge}</div>
            <div class="ranking-team-name">${team.name}</div>
            <div class="ranking-score">${team.score} điểm</div>
            <div class="solo-message">${message}</div>
        `;
        elements.rankingList.appendChild(rankItem);
        return;
    }

    // Chế độ đội - hiển thị bảng xếp hạng
    const sortedTeams = [...gameState.teams].sort((a, b) => b.score - a.score);

    sortedTeams.forEach((team, index) => {
        const rankItem = document.createElement('div');
        rankItem.className = `ranking-item rank-${index + 1}`;

        let badge = index + 1;
        if (index === 0) badge = '🥇';
        else if (index === 1) badge = '🥈';
        else if (index === 2) badge = '🥉';

        rankItem.innerHTML = `
            <div class="rank-badge">${badge}</div>
            <div class="ranking-team-name">${team.name}</div>
            <div class="ranking-score">${team.score} điểm</div>
        `;
        elements.rankingList.appendChild(rankItem);
    });
}

function renderStats() {
    const stats = [
        { value: gameState.totalQuestions, label: 'Tổng câu hỏi' },
        { value: gameState.correctAnswers, label: 'Trả lời đúng' },
        { value: gameState.wrongAnswers, label: 'Trả lời sai' },
        { value: Math.round((gameState.correctAnswers / Math.max(1, gameState.totalQuestions)) * 100) + '%', label: 'Tỷ lệ đúng' }
    ];

    elements.statsGrid.innerHTML = '';
    stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.innerHTML = `
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        elements.statsGrid.appendChild(card);
    });
}

function resetGameState() {
    gameState.selectedSubject = null;
    gameState.numberOfTeams = 3;
    gameState.currentTeam = 0;
    gameState.teams = [];
    gameState.tiles = [];
    gameState.currentTile = null;
    gameState.currentQuestion = null;
    gameState.totalQuestions = 0;
    gameState.correctAnswers = 0;
    gameState.wrongAnswers = 0;
    gameState.tilesOpened = 0;

    elements.subjectBtns.forEach(btn => btn.classList.remove('selected'));
    elements.teamBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.teams === '3') {
            btn.classList.add('active');
        }
    });
    elements.gameModeBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.mode === 'classic') {
            btn.classList.add('active');
        }
    });
    gameState.gameMode = 'classic';
    // Ẩn thông báo yêu cầu nếu có
    hideStartRequirements();
}

// ==================== FLASHCARD - RENDER DANH SÁCH MÔN ====================
function renderFcSubjects() {
    elements.fcSubjects.innerHTML = '';

    fcSubjects.forEach(subject => {
        const card = document.createElement('button');
        card.className = `fc-subject-card ${subject.color}`;
        card.innerHTML = `
            <span class="fc-subject-icon">${subject.icon}</span>
            <div class="fc-subject-info">
                <h3>${subject.name}</h3>
                <p>${getFlashcardCount(subject.id)} thẻ · ${getSetCount(subject.id)} bộ</p>
            </div>
        `;
        card.addEventListener('click', () => showFlashcardSets(subject));
        elements.fcSubjects.appendChild(card);
    });
}

// ==================== FLASHCARD - HIỂN THỊ DANH SÁCH BỘ ====================
function showFlashcardSets(subject) {
    fcState.selectedSubject = subject;

    // Cập nhật header
    elements.fcSetSubjectIcon.textContent = subject.icon;
    elements.fcSetSubjectName.textContent = subject.name;

    // Render danh sách bộ
    renderFcSets();
    showScreen('flashcard-sets');
}

// ==================== FLASHCARD - RENDER DANH SÁCH BỘ ====================
function renderFcSets() {
    elements.fcSets.innerHTML = '';
    const subject = fcState.selectedSubject;
    const setCount = getSetCount(subject.id);

    for (let i = 1; i <= setCount; i++) {
        const progress = getSetProgress(subject.id, i);
        const card = document.createElement('button');

        // Tính phần trăm hoàn thành (chỉ tính mastered)
        const percent = Math.round((progress.mastered / progress.total) * 100);

        // Xác định trạng thái của bộ
        let statusClass = 'not-started';
        let statusText = 'Chưa học';
        let statusIcon = '📖';

        if (progress.mastered === progress.total) {
            statusClass = 'completed';
            statusText = 'Hoàn thành';
            statusIcon = '🏆';
        } else if (progress.mastered > 0 || progress.review > 0) {
            statusClass = 'in-progress';
            statusText = 'Đang học';
            statusIcon = '📝';
        }

        card.className = `fc-set-card set-${i} ${statusClass}`;
        card.innerHTML = `
            <div class="fc-set-status-badge">${statusIcon}</div>
            <div class="fc-set-number">${i}</div>
            <div class="fc-set-label">Bộ ${i}</div>
            <div class="fc-set-progress-bar">
                <div class="fc-set-progress-fill" style="width: ${percent}%"></div>
            </div>
            <div class="fc-set-stats">
                <span class="mastered">✓ ${progress.mastered}</span>
                <span class="review">↻ ${progress.review}</span>
                <span class="pending">○ ${progress.pending}</span>
            </div>
            <div class="fc-set-status">${statusText}</div>
        `;
        card.addEventListener('click', () => startFlashcardStudy(i));
        elements.fcSets.appendChild(card);
    }
}

// ==================== FLASHCARD - BẮT ĐẦU HỌC ====================
function startFlashcardStudy(setNumber) {
    const subject = fcState.selectedSubject;
    fcState.selectedSet = setNumber;
    fcState.cards = getFlashcards(subject.id, setNumber);
    fcState.displayCards = [...fcState.cards];
    fcState.currentIndex = 0;
    fcState.isFlipped = false;

    // Cập nhật header
    elements.fcSubjectIcon.textContent = subject.icon;
    elements.fcSubjectName.textContent = `${subject.name} - Bộ ${setNumber}`;

    // Render và chuyển màn hình
    renderFcCard();
    showScreen('flashcard-study');
}

// ==================== FLASHCARD - RENDER THẺ ====================
function renderFcCard() {
    const cards = fcState.displayCards;
    const index = fcState.currentIndex;
    const card = cards[index];

    if (!card) return;

    // Cập nhật số thẻ
    elements.fcCurrentIndex.textContent = index + 1;
    elements.fcTotalCards.textContent = cards.length;

    // Cập nhật nội dung thẻ
    elements.fcQuestion.textContent = card.question;
    elements.fcAnswer.textContent = card.answer;

    // Cập nhật trạng thái
    const statusText = card.status === 'mastered' ? 'Đã thuộc' :
                       card.status === 'review' ? 'Cần xem lại' : 'Chưa học';
    elements.fcCardStatus.textContent = statusText;
    elements.fcCardStatus.className = `fc-card-status ${card.status}`;

    // Reset flip
    elements.fcCard.classList.remove('flipped');
    fcState.isFlipped = false;

    // Cập nhật nút điều hướng
    elements.fcPrevBtn.disabled = index === 0;
    elements.fcNextBtn.disabled = index === cards.length - 1;

    // Cập nhật thống kê và progress bar
    updateFcStats();
    renderFcProgressBar();
}

// ==================== FLASHCARD - CẬP NHẬT THỐNG KÊ ====================
function updateFcStats() {
    const cards = fcState.displayCards;
    const mastered = cards.filter(c => c.status === 'mastered').length;
    const review = cards.filter(c => c.status === 'review').length;

    elements.fcMasteredCount.textContent = mastered;
    elements.fcReviewCount.textContent = review;
}

// ==================== FLASHCARD - RENDER PROGRESS BAR ====================
function renderFcProgressBar() {
    const cards = fcState.displayCards;
    elements.fcProgressBar.innerHTML = '';

    cards.forEach((card, index) => {
        const dot = document.createElement('button');
        dot.className = `fc-progress-dot ${card.status}`;
        if (index === fcState.currentIndex) {
            dot.classList.add('current');
        }
        dot.addEventListener('click', () => {
            fcState.currentIndex = index;
            renderFcCard();
        });
        elements.fcProgressBar.appendChild(dot);
    });
}

// ==================== FLASHCARD - LẬT THẺ ====================
function toggleFlipCard() {
    fcState.isFlipped = !fcState.isFlipped;
    if (fcState.isFlipped) {
        elements.fcCard.classList.add('flipped');
    } else {
        elements.fcCard.classList.remove('flipped');
    }
    playSound('flip');
}

// ==================== FLASHCARD - ĐIỀU HƯỚNG ====================
function fcPrevCard() {
    if (fcState.currentIndex > 0) {
        fcState.currentIndex--;
        renderFcCard();
        playSound('click');
    }
}

function fcNextCard() {
    if (fcState.currentIndex < fcState.displayCards.length - 1) {
        fcState.currentIndex++;
        renderFcCard();
        playSound('click');
    }
}

// ==================== FLASHCARD - ĐÁNH DẤU THẺ ====================
function fcMarkCard(status) {
    const card = fcState.displayCards[fcState.currentIndex];
    if (!card) return;

    card.status = status;

    // Cập nhật trong mảng gốc
    const originalCard = fcState.cards.find(c => c.id === card.id);
    if (originalCard) {
        originalCard.status = status;
    }

    // Lưu vào localStorage (với setNumber)
    saveFlashcards(fcState.selectedSubject.id, fcState.selectedSet, fcState.cards);

    // Chuyển thẻ tiếp theo nếu có
    if (fcState.currentIndex < fcState.displayCards.length - 1) {
        fcState.currentIndex++;
    }

    renderFcCard();
    playSound(status === 'mastered' ? 'correct' : 'click');
}

// ==================== FLASHCARD - XÁO TRỘN ====================
function fcShuffleCards() {
    fcState.displayCards = shuffleArray([...fcState.displayCards]);
    fcState.currentIndex = 0;
    renderFcCard();
    playSound('powerup');
}

// ==================== FLASHCARD - ĐẶT LẠI ====================
async function fcResetCards() {
    const confirmed = await showConfirm({
        icon: '↺',
        title: 'Đặt lại tiến độ?',
        message: 'Tất cả thẻ trong bộ này sẽ trở về trạng thái "Chưa học". Bạn có chắc chắn?',
        okText: 'Đặt lại',
        cancelText: 'Hủy',
        danger: true
    });

    if (confirmed) {
        // Reset trong localStorage
        resetFlashcards(fcState.selectedSubject.id, fcState.selectedSet);

        // Lấy lại dữ liệu gốc
        fcState.cards = getFlashcards(fcState.selectedSubject.id, fcState.selectedSet);
        fcState.displayCards = [...fcState.cards];
        fcState.currentIndex = 0;
        renderFcCard();
        playSound('click');
    }
}

// ==================== ÂM THANH ====================
function playSound(type) {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        switch (type) {
            case 'correct':
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.1);
                oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
            case 'wrong':
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(150, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.4);
                break;
            case 'click':
            case 'flip':
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.1);
                break;
            case 'powerup':
                oscillator.type = 'sine';
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.5);
                break;
            case 'start':
            case 'end':
                oscillator.frequency.setValueAtTime(392, audioContext.currentTime);
                oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime + 0.15);
                oscillator.frequency.setValueAtTime(659.25, audioContext.currentTime + 0.3);
                oscillator.frequency.setValueAtTime(783.99, audioContext.currentTime + 0.45);
                gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.7);
                oscillator.start(audioContext.currentTime);
                oscillator.stop(audioContext.currentTime + 0.7);
                break;
        }
    } catch (e) {
        // Bỏ qua nếu không hỗ trợ
    }
}

// ==================== MODAL XÁC NHẬN TÙY CHỈNH ====================
/**
 * Hiển thị modal xác nhận tùy chỉnh
 * @param {Object} options - Các tùy chọn
 * @param {string} options.title - Tiêu đề modal
 * @param {string} options.message - Nội dung thông báo
 * @param {string} options.icon - Emoji icon (mặc định: ⚠️)
 * @param {string} options.okText - Text nút OK (mặc định: Đồng ý)
 * @param {string} options.cancelText - Text nút Cancel (mặc định: Hủy)
 * @param {boolean} options.danger - Nút OK màu đỏ (mặc định: false)
 * @returns {Promise<boolean>} - true nếu nhấn OK, false nếu nhấn Cancel
 */
function showConfirm(options = {}) {
    return new Promise((resolve) => {
        const {
            title = 'Xác nhận',
            message = 'Bạn có chắc chắn?',
            icon = '⚠️',
            okText = 'Đồng ý',
            cancelText = 'Hủy',
            danger = false
        } = options;

        // Cập nhật nội dung modal
        elements.confirmIcon.textContent = icon;
        elements.confirmTitle.textContent = title;
        elements.confirmMessage.textContent = message;
        elements.confirmOkBtn.textContent = okText;
        elements.confirmCancelBtn.textContent = cancelText;

        // Thêm/xóa class danger cho nút OK
        if (danger) {
            elements.confirmOkBtn.classList.add('danger');
        } else {
            elements.confirmOkBtn.classList.remove('danger');
        }

        // Hiển thị modal
        elements.confirmModal.classList.add('active');

        // Xử lý sự kiện
        const handleOk = () => {
            cleanup();
            resolve(true);
        };

        const handleCancel = () => {
            cleanup();
            resolve(false);
        };

        const cleanup = () => {
            elements.confirmModal.classList.remove('active');
            elements.confirmOkBtn.removeEventListener('click', handleOk);
            elements.confirmCancelBtn.removeEventListener('click', handleCancel);
        };

        elements.confirmOkBtn.addEventListener('click', handleOk);
        elements.confirmCancelBtn.addEventListener('click', handleCancel);
    });
}

// ==================== KHỞI CHẠY ỨNG DỤNG ====================
document.addEventListener('DOMContentLoaded', initApp);
