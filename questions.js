/* ============================================
   SMART QUIZ - NGÂN HÀNG CÂU HỎI
   Cấu trúc dữ liệu câu hỏi theo môn học
   Dễ dàng thêm mới hoặc chỉnh sửa
   ============================================ */

/**
 * CẤU TRÚC MỖI CÂU HỎI:
 * {
 *   id: số thứ tự (unique),
 *   question: "Nội dung câu hỏi",
 *   answers: {
 *     A: "Đáp án A",
 *     B: "Đáp án B",
 *     C: "Đáp án C",
 *     D: "Đáp án D"
 *   },
 *   correct: "A" | "B" | "C" | "D",  // Đáp án đúng
 *   points: 10 | 20 | 30,            // Điểm (dễ/trung bình/khó)
 *   difficulty: "easy" | "medium" | "hard"  // Độ khó
 * }
 */

// ==================== CÂU HỎI TOÁN HỌC ====================
const mathQuestions = [
    {
        id: 1,
        question: "Kết quả của phép tính (-5) + 8 là bao nhiêu?",
        answers: {
            A: "-3",
            B: "3",
            C: "13",
            D: "-13"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Số nào sau đây là số nguyên tố?",
        answers: {
            A: "9",
            B: "15",
            C: "17",
            D: "21"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "Tìm x biết: 2x - 5 = 11",
        answers: {
            A: "x = 3",
            B: "x = 8",
            C: "x = 6",
            D: "x = 7"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Góc bù của góc 65° là bao nhiêu?",
        answers: {
            A: "25°",
            B: "115°",
            C: "35°",
            D: "125°"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Trong tam giác ABC, nếu góc A = 50°, góc B = 60° thì góc C bằng bao nhiêu?",
        answers: {
            A: "70°",
            B: "80°",
            C: "60°",
            D: "90°"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 6,
        question: "Tỉ số của 3 và 5 được viết dưới dạng phân số là:",
        answers: {
            A: "5/3",
            B: "3/5",
            C: "3/8",
            D: "5/8"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 7,
        question: "Nếu a/b = c/d thì theo tính chất tỉ lệ thức, ta có:",
        answers: {
            A: "a × d = b × c",
            B: "a × b = c × d",
            C: "a + b = c + d",
            D: "a - b = c - d"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 8,
        question: "Đường thẳng đi qua trung điểm của cạnh đáy và song song với cạnh bên gọi là gì?",
        answers: {
            A: "Đường trung tuyến",
            B: "Đường cao",
            C: "Đường trung bình",
            D: "Đường phân giác"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 9,
        question: "√49 + √16 = ?",
        answers: {
            A: "10",
            B: "11",
            C: "12",
            D: "13"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 10,
        question: "Hai tam giác bằng nhau theo trường hợp nào nếu có 3 cạnh tương ứng bằng nhau?",
        answers: {
            A: "Góc - Cạnh - Góc",
            B: "Cạnh - Góc - Cạnh",
            C: "Cạnh - Cạnh - Cạnh",
            D: "Góc - Góc - Cạnh"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 11,
        question: "Giá trị của biểu thức 3² + 4² là:",
        answers: {
            A: "14",
            B: "25",
            C: "49",
            D: "7"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 12,
        question: "Trong hình thang cân, hai đường chéo có tính chất gì?",
        answers: {
            A: "Vuông góc với nhau",
            B: "Bằng nhau",
            C: "Song song với nhau",
            D: "Không có tính chất đặc biệt"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    }
];

// ==================== CÂU HỎI KHOA HỌC TỰ NHIÊN ====================
const scienceQuestions = [
    {
        id: 1,
        question: "Đơn vị đo cường độ dòng điện là gì?",
        answers: {
            A: "Vôn (V)",
            B: "Ampe (A)",
            C: "Ôm (Ω)",
            D: "Oát (W)"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Công thức hóa học của nước là gì?",
        answers: {
            A: "H₂O",
            B: "CO₂",
            C: "NaCl",
            D: "O₂"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "Quá trình quang hợp xảy ra chủ yếu ở bộ phận nào của cây?",
        answers: {
            A: "Rễ",
            B: "Thân",
            C: "Lá",
            D: "Hoa"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Trong bảng tuần hoàn, nguyên tố Oxi có số hiệu nguyên tử là:",
        answers: {
            A: "6",
            B: "7",
            C: "8",
            D: "9"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Ánh sáng truyền trong chân không với vận tốc xấp xỉ:",
        answers: {
            A: "300.000 km/s",
            B: "300.000 m/s",
            C: "30.000 km/s",
            D: "3.000 km/s"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 6,
        question: "Tế bào thực vật khác tế bào động vật ở điểm nào?",
        answers: {
            A: "Có nhân",
            B: "Có màng tế bào",
            C: "Có thành tế bào và lục lạp",
            D: "Có ti thể"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 7,
        question: "Khí nào chiếm tỉ lệ cao nhất trong không khí?",
        answers: {
            A: "Oxi",
            B: "Nitơ",
            C: "Cacbon đioxit",
            D: "Argon"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 8,
        question: "pH = 7 biểu thị môi trường:",
        answers: {
            A: "Axit",
            B: "Bazơ",
            C: "Trung tính",
            D: "Kiềm mạnh"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 9,
        question: "Định luật bảo toàn khối lượng do ai phát hiện?",
        answers: {
            A: "Newton",
            B: "Lavoisier",
            C: "Einstein",
            D: "Mendeleev"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 10,
        question: "Hiện tượng cầu vồng là do ánh sáng bị:",
        answers: {
            A: "Phản xạ",
            B: "Khúc xạ và tán sắc",
            C: "Hấp thụ",
            D: "Nhiễu xạ"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 11,
        question: "Vitamin nào được tổng hợp khi da tiếp xúc với ánh nắng mặt trời?",
        answers: {
            A: "Vitamin A",
            B: "Vitamin B",
            C: "Vitamin C",
            D: "Vitamin D"
        },
        correct: "D",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 12,
        question: "Đơn vị đo điện trở là:",
        answers: {
            A: "Ampe",
            B: "Vôn",
            C: "Ôm",
            D: "Oát"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    }
];

// ==================== CÂU HỎI TIẾNG ANH ====================
const englishQuestions = [
    {
        id: 1,
        question: "Choose the correct form: She _____ to school every day.",
        answers: {
            A: "go",
            B: "goes",
            C: "going",
            D: "went"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "What is the past tense of 'eat'?",
        answers: {
            A: "eated",
            B: "eaten",
            C: "ate",
            D: "eating"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "Which word is a synonym of 'beautiful'?",
        answers: {
            A: "ugly",
            B: "pretty",
            C: "bad",
            D: "slow"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Complete: If it rains, we _____ stay at home.",
        answers: {
            A: "will",
            B: "would",
            C: "can",
            D: "could"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Choose the correct preposition: The book is _____ the table.",
        answers: {
            A: "in",
            B: "at",
            C: "on",
            D: "under"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 6,
        question: "What does 'environment' mean in Vietnamese?",
        answers: {
            A: "Môi trường",
            B: "Thiết bị",
            C: "Phát triển",
            D: "Giải trí"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 7,
        question: "Choose the correct sentence:",
        answers: {
            A: "He don't like coffee.",
            B: "He doesn't likes coffee.",
            C: "He doesn't like coffee.",
            D: "He not like coffee."
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 8,
        question: "What is the comparative form of 'good'?",
        answers: {
            A: "gooder",
            B: "more good",
            C: "better",
            D: "best"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 9,
        question: "Complete: _____ you ever been to Ha Long Bay?",
        answers: {
            A: "Do",
            B: "Did",
            C: "Have",
            D: "Are"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 10,
        question: "Which sentence uses Present Perfect correctly?",
        answers: {
            A: "I have saw that movie.",
            B: "I have seen that movie.",
            C: "I have see that movie.",
            D: "I has seen that movie."
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 11,
        question: "What is the antonym of 'noisy'?",
        answers: {
            A: "loud",
            B: "quiet",
            C: "busy",
            D: "crowded"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 12,
        question: "Choose the correct passive voice: The homework _____ by the students.",
        answers: {
            A: "is doing",
            B: "is done",
            C: "are done",
            D: "was do"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    }
];

// ==================== CÂU HỎI LỊCH SỬ & ĐỊA LÝ ====================
const historyQuestions = [
    {
        id: 1,
        question: "Cuộc khởi nghĩa Hai Bà Trưng diễn ra vào năm nào?",
        answers: {
            A: "Năm 40",
            B: "Năm 248",
            C: "Năm 542",
            D: "Năm 938"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Thủ đô của Việt Nam là:",
        answers: {
            A: "Thành phố Hồ Chí Minh",
            B: "Đà Nẵng",
            C: "Hà Nội",
            D: "Huế"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "Sông nào dài nhất Việt Nam?",
        answers: {
            A: "Sông Hồng",
            B: "Sông Mê Kông",
            C: "Sông Đà",
            D: "Sông Đồng Nai"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 4,
        question: "Chiến thắng Bạch Đằng năm 938 do ai lãnh đạo?",
        answers: {
            A: "Lý Thường Kiệt",
            B: "Trần Hưng Đạo",
            C: "Ngô Quyền",
            D: "Lê Lợi"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Việt Nam nằm ở khu vực nào của châu Á?",
        answers: {
            A: "Đông Á",
            B: "Nam Á",
            C: "Đông Nam Á",
            D: "Trung Á"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 6,
        question: "Đỉnh núi cao nhất Việt Nam là:",
        answers: {
            A: "Phan-xi-păng",
            B: "Ngọc Linh",
            C: "Bà Đen",
            D: "Tây Côn Lĩnh"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 7,
        question: "Nhà Trần đánh thắng quân Mông Nguyên mấy lần?",
        answers: {
            A: "1 lần",
            B: "2 lần",
            C: "3 lần",
            D: "4 lần"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 8,
        question: "Vịnh Hạ Long thuộc tỉnh nào?",
        answers: {
            A: "Hải Phòng",
            B: "Quảng Ninh",
            C: "Thanh Hóa",
            D: "Nghệ An"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 9,
        question: "Thời kỳ Bắc thuộc kéo dài khoảng bao nhiêu năm?",
        answers: {
            A: "Khoảng 500 năm",
            B: "Khoảng 1000 năm",
            C: "Khoảng 100 năm",
            D: "Khoảng 300 năm"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 10,
        question: "Việt Nam có đường biên giới trên bộ với mấy quốc gia?",
        answers: {
            A: "2 quốc gia",
            B: "3 quốc gia",
            C: "4 quốc gia",
            D: "5 quốc gia"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 11,
        question: "Cố đô Huế được UNESCO công nhận là Di sản Văn hóa Thế giới năm nào?",
        answers: {
            A: "1990",
            B: "1993",
            C: "1999",
            D: "2003"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 12,
        question: "Đồng bằng nào lớn nhất Việt Nam?",
        answers: {
            A: "Đồng bằng sông Hồng",
            B: "Đồng bằng sông Cửu Long",
            C: "Đồng bằng Thanh - Nghệ - Tĩnh",
            D: "Đồng bằng Duyên hải miền Trung"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    }
];

// ==================== OBJECT TỔNG HỢP TẤT CẢ CÂU HỎI ====================
/**
 * Đây là object chính chứa tất cả câu hỏi
 * Được sử dụng trong app.js để lấy câu hỏi theo môn
 */
const allQuestions = {
    math: mathQuestions,
    science: scienceQuestions,
    english: englishQuestions,
    history: historyQuestions
};

// ==================== CÁC LOẠI POWER-UP ====================
/**
 * Định nghĩa các loại ô đặc biệt (Power-ups)
 * type: Loại power-up
 * icon: Emoji hiển thị
 * title: Tiêu đề
 * description: Mô tả
 * effect: Hàm xử lý effect (được gọi từ app.js)
 */
const powerUpTypes = [
    {
        type: "double",
        icon: "⭐",
        title: "Nhân Đôi Điểm!",
        description: "Điểm của bạn được nhân đôi!",
        cssClass: "powerup-double",
        effectType: "positive"
    },
    {
        type: "minus",
        icon: "💥",
        title: "Ôi Không!",
        description: "Đội bạn bị trừ điểm!",
        cssClass: "powerup-minus",
        effectType: "negative"
    },
    {
        type: "swap",
        icon: "🔄",
        title: "Tráo Đổi Điểm!",
        description: "Điểm của bạn được tráo với đội khác!",
        cssClass: "powerup-swap",
        effectType: "neutral"
    }
];

// ==================== THÔNG TIN MÔN HỌC ====================
const subjectInfo = {
    math: {
        name: "Toán Học",
        icon: "🔢",
        color: "#3498db"
    },
    science: {
        name: "Khoa Học Tự Nhiên",
        icon: "🔬",
        color: "#2ecc71"
    },
    english: {
        name: "Tiếng Anh",
        icon: "🌍",
        color: "#9b59b6"
    },
    history: {
        name: "Lịch Sử & Địa Lý",
        icon: "📜",
        color: "#e67e22"
    }
};

// ==================== HÀM HELPER ====================
/**
 * Xáo trộn mảng (Shuffle array)
 * Sử dụng thuật toán Fisher-Yates
 * @param {Array} array - Mảng cần xáo trộn
 * @returns {Array} - Mảng đã xáo trộn
 */
function shuffleArray(array) {
    // Tạo bản sao để không thay đổi mảng gốc
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        // Chọn ngẫu nhiên một index từ 0 đến i
        const j = Math.floor(Math.random() * (i + 1));
        // Hoán đổi vị trí
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

/**
 * Lấy câu hỏi ngẫu nhiên theo môn học
 * @param {string} subject - Tên môn học (math, science, english, history)
 * @param {number} count - Số lượng câu hỏi cần lấy
 * @returns {Array} - Mảng câu hỏi đã xáo trộn
 */
function getRandomQuestions(subject, count) {
    const questions = allQuestions[subject];
    if (!questions) {
        console.error(`Không tìm thấy câu hỏi cho môn: ${subject}`);
        return [];
    }
    // Xáo trộn và lấy số lượng cần thiết
    const shuffled = shuffleArray(questions);
    return shuffled.slice(0, Math.min(count, shuffled.length));
}
