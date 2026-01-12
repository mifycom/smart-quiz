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

// ==================== CÂU HỎI TOÁN HỌC LỚP 7 ====================
const mathQuestions = [
    // === SỐ HỮU TỈ VÀ SỐ THỰC ===
    {
        id: 1,
        question: "Số hữu tỉ nào sau đây nằm giữa -1 và 0?",
        answers: {
            A: "-3/2",
            B: "-1/2",
            C: "1/2",
            D: "-2"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Kết quả của phép tính (-2/3) + (5/6) là:",
        answers: {
            A: "1/6",
            B: "-1/6",
            C: "1/2",
            D: "7/6"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 3,
        question: "Giá trị tuyệt đối của số -2,5 là:",
        answers: {
            A: "-2,5",
            B: "2,5",
            C: "0",
            D: "-5"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Số đối của số hữu tỉ -3/4 là:",
        answers: {
            A: "4/3",
            B: "-4/3",
            C: "3/4",
            D: "-3/4"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 5,
        question: "Kết quả của (-1/2) × (-2/3) × 6 là:",
        answers: {
            A: "-2",
            B: "2",
            C: "-1",
            D: "1"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 6,
        question: "Số nào sau đây là số vô tỉ?",
        answers: {
            A: "0,333...",
            B: "√4",
            C: "√2",
            D: "22/7"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 7,
        question: "Biểu diễn thập phân của 3/8 là:",
        answers: {
            A: "0,375",
            B: "0,38",
            C: "0,35",
            D: "0,325"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 8,
        question: "Sắp xếp các số -1/2, 2/3, -3/4, 1/6 theo thứ tự tăng dần:",
        answers: {
            A: "-3/4 < -1/2 < 1/6 < 2/3",
            B: "-1/2 < -3/4 < 1/6 < 2/3",
            C: "-3/4 < -1/2 < 2/3 < 1/6",
            D: "1/6 < -1/2 < -3/4 < 2/3"
        },
        correct: "A",
        points: 30,
        difficulty: "hard"
    },
    // === TỈ LỆ THỨC ===
    {
        id: 9,
        question: "Nếu a/b = c/d thì theo tính chất tỉ lệ thức, ta có:",
        answers: {
            A: "a × d = b × c",
            B: "a × b = c × d",
            C: "a + b = c + d",
            D: "a/c = d/b"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 10,
        question: "Tìm x biết: x/3 = 12/9",
        answers: {
            A: "x = 2",
            B: "x = 4",
            C: "x = 6",
            D: "x = 36"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 11,
        question: "Hai đại lượng x và y tỉ lệ thuận. Khi x = 4 thì y = 12. Khi x = 7 thì y bằng:",
        answers: {
            A: "15",
            B: "18",
            C: "21",
            D: "24"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 12,
        question: "Hai đại lượng x và y tỉ lệ nghịch. Khi x = 2 thì y = 30. Khi x = 5 thì y bằng:",
        answers: {
            A: "10",
            B: "12",
            C: "15",
            D: "75"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 13,
        question: "Chia số 120 thành 3 phần tỉ lệ với 2, 3, 5. Phần lớn nhất là:",
        answers: {
            A: "24",
            B: "36",
            C: "50",
            D: "60"
        },
        correct: "D",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 14,
        question: "Ba công nhân làm chung một công việc hết 4 giờ. Nếu chỉ có 2 công nhân (năng suất như nhau) thì hết bao lâu?",
        answers: {
            A: "5 giờ",
            B: "6 giờ",
            C: "8 giờ",
            D: "12 giờ"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    // === ĐẠI SỐ: ĐƠN THỨC, ĐA THỨC ===
    {
        id: 15,
        question: "Bậc của đơn thức 3x²y³z là:",
        answers: {
            A: "3",
            B: "5",
            C: "6",
            D: "9"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 16,
        question: "Thu gọn đơn thức: 2x²y × 3xy² =",
        answers: {
            A: "5x³y³",
            B: "6x³y³",
            C: "6x²y²",
            D: "5x²y²"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 17,
        question: "Đa thức P(x) = 3x² - 5x + 2 có bậc là:",
        answers: {
            A: "1",
            B: "2",
            C: "3",
            D: "5"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 18,
        question: "Giá trị của đa thức P(x) = 2x² - 3x + 1 tại x = 2 là:",
        answers: {
            A: "1",
            B: "3",
            C: "5",
            D: "7"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 19,
        question: "Cho P(x) = x² + 2x - 3 và Q(x) = 2x² - x + 1. Tính P(x) + Q(x):",
        answers: {
            A: "3x² + x - 2",
            B: "3x² + 3x - 2",
            C: "3x² - x - 2",
            D: "x² + x - 2"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 20,
        question: "Nghiệm của đa thức P(x) = x² - 4 là:",
        answers: {
            A: "x = 4",
            B: "x = -4",
            C: "x = 2 hoặc x = -2",
            D: "x = 0"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 21,
        question: "Đa thức nào sau đây có nghiệm bằng 3?",
        answers: {
            A: "P(x) = x² - 9",
            B: "P(x) = x² + 9",
            C: "P(x) = x + 3",
            D: "P(x) = x² - 6x + 10"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    // === PHƯƠNG TRÌNH BẬC NHẤT MỘT ẨN ===
    {
        id: 22,
        question: "Giải phương trình: 3x - 6 = 0",
        answers: {
            A: "x = -2",
            B: "x = 2",
            C: "x = 3",
            D: "x = 6"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 23,
        question: "Giải phương trình: 2(x - 3) = 4x + 2",
        answers: {
            A: "x = -4",
            B: "x = 4",
            C: "x = -2",
            D: "x = 2"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 24,
        question: "Phương trình nào sau đây có nghiệm x = -1?",
        answers: {
            A: "2x + 3 = 1",
            B: "3x - 2 = 1",
            C: "x + 5 = 6",
            D: "2x - 1 = -3"
        },
        correct: "D",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 25,
        question: "Giải phương trình: (x+1)/2 - (x-1)/3 = 1",
        answers: {
            A: "x = 1",
            B: "x = 2",
            C: "x = 3",
            D: "x = 4"
        },
        correct: "A",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 26,
        question: "Một số cộng với 15 rồi chia cho 3 thì bằng 12. Tìm số đó.",
        answers: {
            A: "15",
            B: "21",
            C: "27",
            D: "36"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 27,
        question: "Tuổi bố hơn tuổi con 25 tuổi. Biết tuổi bố gấp 3 lần tuổi con. Hỏi con bao nhiêu tuổi?",
        answers: {
            A: "10 tuổi",
            B: "12,5 tuổi",
            C: "15 tuổi",
            D: "25 tuổi"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    // === HÌNH HỌC: GÓC, ĐƯỜNG THẲNG ===
    {
        id: 28,
        question: "Hai góc kề bù có tổng số đo là:",
        answers: {
            A: "90°",
            B: "180°",
            C: "270°",
            D: "360°"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 29,
        question: "Góc bù của góc 72° là:",
        answers: {
            A: "18°",
            B: "28°",
            C: "108°",
            D: "288°"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 30,
        question: "Hai góc đối đỉnh có tính chất gì?",
        answers: {
            A: "Bằng nhau",
            B: "Bù nhau",
            C: "Phụ nhau",
            D: "Vuông góc"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 31,
        question: "Cho đường thẳng a cắt hai đường thẳng b và c. Nếu hai góc so le trong bằng nhau thì:",
        answers: {
            A: "b vuông góc c",
            B: "b song song c",
            C: "b cắt c",
            D: "b trùng c"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 32,
        question: "Qua một điểm nằm ngoài đường thẳng cho trước, có bao nhiêu đường thẳng song song với đường thẳng đó?",
        answers: {
            A: "Không có",
            B: "Một đường",
            C: "Hai đường",
            D: "Vô số đường"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 33,
        question: "Cho a // b, đường thẳng c cắt a tại A và cắt b tại B. Góc tạo bởi c và a là 65°. Góc so le trong với góc này là:",
        answers: {
            A: "65°",
            B: "115°",
            C: "25°",
            D: "155°"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    // === HÌNH HỌC: TAM GIÁC ===
    {
        id: 34,
        question: "Tổng ba góc trong một tam giác bằng:",
        answers: {
            A: "90°",
            B: "180°",
            C: "270°",
            D: "360°"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 35,
        question: "Trong tam giác ABC, góc A = 50°, góc B = 70°. Góc C bằng:",
        answers: {
            A: "50°",
            B: "60°",
            C: "70°",
            D: "120°"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 36,
        question: "Tam giác có một góc bằng 90° được gọi là:",
        answers: {
            A: "Tam giác nhọn",
            B: "Tam giác tù",
            C: "Tam giác vuông",
            D: "Tam giác đều"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 37,
        question: "Trong tam giác vuông, góc vuông có số đo là 90°. Hai góc nhọn còn lại có tổng bằng:",
        answers: {
            A: "45°",
            B: "90°",
            C: "180°",
            D: "270°"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 38,
        question: "Tam giác có hai cạnh bằng nhau được gọi là:",
        answers: {
            A: "Tam giác đều",
            B: "Tam giác vuông",
            C: "Tam giác cân",
            D: "Tam giác thường"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 39,
        question: "Góc ở đáy của tam giác cân có số đo 70°. Góc ở đỉnh bằng:",
        answers: {
            A: "40°",
            B: "50°",
            C: "70°",
            D: "110°"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 40,
        question: "Trong tam giác ABC, cạnh đối diện với góc A được ký hiệu là:",
        answers: {
            A: "Cạnh AB",
            B: "Cạnh AC",
            C: "Cạnh BC",
            D: "Cạnh a hoặc BC"
        },
        correct: "D",
        points: 10,
        difficulty: "easy"
    },
    // === TAM GIÁC BẰNG NHAU ===
    {
        id: 41,
        question: "Hai tam giác bằng nhau theo trường hợp c.c.c khi:",
        answers: {
            A: "Có 2 cạnh bằng nhau",
            B: "Có 3 cạnh tương ứng bằng nhau",
            C: "Có 3 góc bằng nhau",
            D: "Có 2 góc bằng nhau"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 42,
        question: "Trường hợp bằng nhau c.g.c của tam giác yêu cầu:",
        answers: {
            A: "Hai cạnh và một góc bất kỳ",
            B: "Hai cạnh và góc xen giữa",
            C: "Ba cạnh bằng nhau",
            D: "Hai góc và một cạnh"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 43,
        question: "Hai tam giác vuông bằng nhau theo trường hợp cạnh huyền - cạnh góc vuông khi:",
        answers: {
            A: "Cạnh huyền và 1 cạnh góc vuông tương ứng bằng nhau",
            B: "Hai cạnh góc vuông bằng nhau",
            C: "Cạnh huyền bằng nhau",
            D: "Một góc nhọn bằng nhau"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 44,
        question: "Cho tam giác ABC = tam giác DEF. Nếu AB = 5cm, BC = 7cm, AC = 6cm thì DF bằng:",
        answers: {
            A: "5 cm",
            B: "6 cm",
            C: "7 cm",
            D: "Không xác định được"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === CÁC ĐƯỜNG TRONG TAM GIÁC ===
    {
        id: 45,
        question: "Đường trung tuyến của tam giác là đoạn thẳng nối:",
        answers: {
            A: "Đỉnh với trung điểm cạnh đối diện",
            B: "Đỉnh với chân đường vuông góc",
            C: "Hai trung điểm của hai cạnh",
            D: "Tâm đường tròn ngoại tiếp với đỉnh"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 46,
        question: "Ba đường trung tuyến của tam giác đồng quy tại một điểm gọi là:",
        answers: {
            A: "Trực tâm",
            B: "Trọng tâm",
            C: "Tâm đường tròn nội tiếp",
            D: "Tâm đường tròn ngoại tiếp"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 47,
        question: "Trọng tâm G của tam giác chia mỗi đường trung tuyến thành hai phần có tỉ lệ:",
        answers: {
            A: "1:1",
            B: "1:2",
            C: "2:1",
            D: "1:3"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 48,
        question: "Đường cao của tam giác là đoạn thẳng:",
        answers: {
            A: "Nối đỉnh với trung điểm cạnh đối diện",
            B: "Vuông góc từ đỉnh đến cạnh đối diện",
            C: "Chia đôi góc tại đỉnh",
            D: "Song song với cạnh đáy"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === THỐNG KÊ ===
    {
        id: 49,
        question: "Số trung bình cộng của dãy số 4, 6, 8, 10, 12 là:",
        answers: {
            A: "6",
            B: "8",
            C: "10",
            D: "40"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 50,
        question: "Mốt của một dãy số là:",
        answers: {
            A: "Số lớn nhất",
            B: "Số nhỏ nhất",
            C: "Giá trị xuất hiện nhiều nhất",
            D: "Giá trị trung bình"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    }
];

// ==================== CÂU HỎI KHTN LỚP 7 (VẬT LÝ + HÓA HỌC + SINH HỌC) ====================
const scienceQuestions = [
    // === VẬT LÝ: TỐC ĐỘ VÀ CHUYỂN ĐỘNG ===
    {
        id: 1,
        question: "Đơn vị đo tốc độ trong hệ SI là:",
        answers: {
            A: "km/h",
            B: "m/s",
            C: "cm/s",
            D: "m/phút"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Một xe đi được 120km trong 2 giờ. Tốc độ trung bình của xe là:",
        answers: {
            A: "40 km/h",
            B: "50 km/h",
            C: "60 km/h",
            D: "80 km/h"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "Đổi 72 km/h sang m/s:",
        answers: {
            A: "10 m/s",
            B: "20 m/s",
            C: "36 m/s",
            D: "72 m/s"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 4,
        question: "Chuyển động nào sau đây là chuyển động đều?",
        answers: {
            A: "Xe đang tăng tốc",
            B: "Xe đang phanh",
            C: "Kim giây đồng hồ",
            D: "Quả bóng rơi tự do"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Một người đi bộ với tốc độ 5 km/h trong 30 phút. Quãng đường đi được là:",
        answers: {
            A: "2 km",
            B: "2,5 km",
            C: "3 km",
            D: "5 km"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === VẬT LÝ: ÂM THANH ===
    {
        id: 6,
        question: "Âm thanh truyền nhanh nhất trong môi trường nào?",
        answers: {
            A: "Chân không",
            B: "Không khí",
            C: "Nước",
            D: "Thép"
        },
        correct: "D",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 7,
        question: "Đơn vị đo tần số âm thanh là:",
        answers: {
            A: "dB (decibel)",
            B: "Hz (Hertz)",
            C: "m/s",
            D: "W (Watt)"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 8,
        question: "Tai người có thể nghe được âm thanh có tần số trong khoảng:",
        answers: {
            A: "0 - 20 Hz",
            B: "20 - 20.000 Hz",
            C: "20.000 - 100.000 Hz",
            D: "Mọi tần số"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 9,
        question: "Âm thanh có tần số dưới 20 Hz gọi là:",
        answers: {
            A: "Siêu âm",
            B: "Hạ âm",
            C: "Âm nghe được",
            D: "Âm to"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 10,
        question: "Độ to của âm được đo bằng đơn vị:",
        answers: {
            A: "Hz",
            B: "m/s",
            C: "dB",
            D: "N"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    // === VẬT LÝ: ÁNH SÁNG ===
    {
        id: 11,
        question: "Ánh sáng truyền đi theo đường nào trong môi trường trong suốt đồng tính?",
        answers: {
            A: "Đường cong",
            B: "Đường thẳng",
            C: "Đường gấp khúc",
            D: "Đường xoắn ốc"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 12,
        question: "Hiện tượng phản xạ ánh sáng tuân theo định luật nào?",
        answers: {
            A: "Góc tới bằng góc phản xạ",
            B: "Góc tới lớn hơn góc phản xạ",
            C: "Góc tới nhỏ hơn góc phản xạ",
            D: "Không có quy luật"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 13,
        question: "Gương phẳng tạo ra ảnh có đặc điểm gì?",
        answers: {
            A: "Ảnh thật, cùng chiều",
            B: "Ảnh ảo, ngược chiều",
            C: "Ảnh ảo, cùng chiều, bằng vật",
            D: "Ảnh thật, ngược chiều"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 14,
        question: "Gương cầu lõm có tác dụng gì với chùm sáng song song?",
        answers: {
            A: "Cho chùm phản xạ phân kỳ",
            B: "Cho chùm phản xạ hội tụ",
            C: "Cho chùm phản xạ song song",
            D: "Hấp thụ hoàn toàn"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 15,
        question: "Vận tốc ánh sáng trong chân không xấp xỉ:",
        answers: {
            A: "300 km/s",
            B: "3.000 km/s",
            C: "300.000 km/s",
            D: "3.000.000 km/s"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    // === HÓA HỌC: NGUYÊN TỬ, PHÂN TỬ ===
    {
        id: 16,
        question: "Nguyên tử gồm có:",
        answers: {
            A: "Hạt nhân và electron",
            B: "Proton và neutron",
            C: "Chỉ có electron",
            D: "Chỉ có hạt nhân"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 17,
        question: "Hạt mang điện tích dương trong nguyên tử là:",
        answers: {
            A: "Electron",
            B: "Proton",
            C: "Neutron",
            D: "Hạt nhân"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 18,
        question: "Số hiệu nguyên tử cho biết:",
        answers: {
            A: "Số neutron",
            B: "Số proton (và electron)",
            C: "Khối lượng nguyên tử",
            D: "Số lớp electron"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 19,
        question: "Nguyên tử Cacbon có số hiệu nguyên tử là 6. Số electron của nguyên tử C là:",
        answers: {
            A: "3",
            B: "6",
            C: "12",
            D: "18"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 20,
        question: "Phân tử là hạt đại diện cho chất, gồm:",
        answers: {
            A: "Một nguyên tử",
            B: "Hai nguyên tử trở lên",
            C: "Một hoặc nhiều nguyên tử liên kết",
            D: "Chỉ các nguyên tử giống nhau"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    // === HÓA HỌC: NGUYÊN TỐ VÀ BẢNG TUẦN HOÀN ===
    {
        id: 21,
        question: "Ký hiệu hóa học của nguyên tố Natri là:",
        answers: {
            A: "N",
            B: "Na",
            C: "Ni",
            D: "Ne"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 22,
        question: "Nguyên tố nào có ký hiệu là Fe?",
        answers: {
            A: "Flo",
            B: "Đồng",
            C: "Sắt",
            D: "Kẽm"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 23,
        question: "Trong bảng tuần hoàn, các nguyên tố được sắp xếp theo:",
        answers: {
            A: "Khối lượng nguyên tử tăng dần",
            B: "Số hiệu nguyên tử tăng dần",
            C: "Số neutron tăng dần",
            D: "Theo thứ tự chữ cái"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 24,
        question: "Nguyên tố Oxi có số hiệu nguyên tử là:",
        answers: {
            A: "6",
            B: "7",
            C: "8",
            D: "16"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 25,
        question: "Nhóm nguyên tố nào trong bảng tuần hoàn gồm các khí hiếm?",
        answers: {
            A: "Nhóm IA",
            B: "Nhóm VIIA",
            C: "Nhóm VIIIA",
            D: "Nhóm IIA"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    // === HÓA HỌC: CÔNG THỨC HÓA HỌC ===
    {
        id: 26,
        question: "Công thức hóa học của nước là:",
        answers: {
            A: "HO",
            B: "H₂O",
            C: "H₂O₂",
            D: "OH"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 27,
        question: "Phân tử khí Oxi có công thức hóa học là:",
        answers: {
            A: "O",
            B: "O₂",
            C: "O₃",
            D: "2O"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 28,
        question: "Công thức hóa học CO₂ cho biết phân tử gồm:",
        answers: {
            A: "1 nguyên tử C và 1 nguyên tử O",
            B: "1 nguyên tử C và 2 nguyên tử O",
            C: "2 nguyên tử C và 1 nguyên tử O",
            D: "2 nguyên tử C và 2 nguyên tử O"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 29,
        question: "Hóa trị của nguyên tố Oxi trong hầu hết các hợp chất là:",
        answers: {
            A: "I",
            B: "II",
            C: "III",
            D: "IV"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 30,
        question: "Lập công thức hóa học của hợp chất tạo bởi Al (hóa trị III) và O (hóa trị II):",
        answers: {
            A: "AlO",
            B: "Al₂O",
            C: "AlO₃",
            D: "Al₂O₃"
        },
        correct: "D",
        points: 30,
        difficulty: "hard"
    },
    // === HÓA HỌC: PHẢN ỨNG HÓA HỌC ===
    {
        id: 31,
        question: "Dấu hiệu nhận biết có phản ứng hóa học xảy ra là:",
        answers: {
            A: "Chất mới được tạo thành",
            B: "Nhiệt độ thay đổi",
            C: "Màu sắc thay đổi",
            D: "Tất cả các ý trên"
        },
        correct: "D",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 32,
        question: "Trong phản ứng hóa học, tổng khối lượng các chất tham gia:",
        answers: {
            A: "Lớn hơn tổng khối lượng sản phẩm",
            B: "Nhỏ hơn tổng khối lượng sản phẩm",
            C: "Bằng tổng khối lượng sản phẩm",
            D: "Không xác định được"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 33,
        question: "Phương trình hóa học: 2H₂ + O₂ → 2H₂O biểu diễn phản ứng nào?",
        answers: {
            A: "Phân hủy nước",
            B: "Đốt cháy hidro",
            C: "Điện phân nước",
            D: "Oxi hóa nước"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 34,
        question: "Cân bằng phương trình: Fe + O₂ → Fe₂O₃. Hệ số của Fe là:",
        answers: {
            A: "1",
            B: "2",
            C: "3",
            D: "4"
        },
        correct: "D",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 35,
        question: "Phản ứng nào sau đây là phản ứng phân hủy?",
        answers: {
            A: "Fe + S → FeS",
            B: "CaCO₃ → CaO + CO₂",
            C: "2H₂ + O₂ → 2H₂O",
            D: "NaOH + HCl → NaCl + H₂O"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === SINH HỌC: TẾ BÀO ===
    {
        id: 36,
        question: "Bào quan nào được coi là 'nhà máy năng lượng' của tế bào?",
        answers: {
            A: "Nhân",
            B: "Ti thể",
            C: "Lục lạp",
            D: "Ribosome"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 37,
        question: "Tế bào thực vật khác tế bào động vật ở điểm nào?",
        answers: {
            A: "Có nhân",
            B: "Có ti thể",
            C: "Có thành tế bào và lục lạp",
            D: "Có màng sinh chất"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 38,
        question: "Chức năng chính của nhân tế bào là:",
        answers: {
            A: "Quang hợp",
            B: "Hô hấp tế bào",
            C: "Chứa vật chất di truyền, điều khiển hoạt động tế bào",
            D: "Tổng hợp protein"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 39,
        question: "Lục lạp có chức năng:",
        answers: {
            A: "Hô hấp tế bào",
            B: "Quang hợp",
            C: "Vận chuyển chất",
            D: "Phân bào"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 40,
        question: "Quá trình phân bào nguyên phân tạo ra:",
        answers: {
            A: "2 tế bào con giống tế bào mẹ",
            B: "4 tế bào con khác tế bào mẹ",
            C: "1 tế bào lớn hơn",
            D: "2 tế bào con khác tế bào mẹ"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    // === SINH HỌC: TRAO ĐỔI CHẤT ===
    {
        id: 41,
        question: "Quang hợp xảy ra chủ yếu ở cơ quan nào của cây?",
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
        id: 42,
        question: "Phương trình tổng quát của quang hợp là:",
        answers: {
            A: "CO₂ + H₂O → C₆H₁₂O₆ + O₂",
            B: "C₆H₁₂O₆ + O₂ → CO₂ + H₂O",
            C: "CO₂ + O₂ → C₆H₁₂O₆",
            D: "H₂O → H₂ + O₂"
        },
        correct: "A",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 43,
        question: "Sản phẩm của quá trình hô hấp tế bào là:",
        answers: {
            A: "Glucose và O₂",
            B: "CO₂, H₂O và năng lượng",
            C: "Tinh bột và O₂",
            D: "CO₂ và glucose"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 44,
        question: "Khí nào được cây nhả ra trong quá trình quang hợp?",
        answers: {
            A: "CO₂",
            B: "N₂",
            C: "O₂",
            D: "H₂"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 45,
        question: "Nước và muối khoáng được vận chuyển trong cây qua:",
        answers: {
            A: "Mạch rây",
            B: "Mạch gỗ",
            C: "Lớp vỏ",
            D: "Tầng sinh bần"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === SINH HỌC: CƠ THỂ NGƯỜI ===
    {
        id: 46,
        question: "Hệ tuần hoàn gồm:",
        answers: {
            A: "Tim và mạch máu",
            B: "Phổi và khí quản",
            C: "Dạ dày và ruột",
            D: "Não và tủy sống"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 47,
        question: "Chức năng của hồng cầu là:",
        answers: {
            A: "Bảo vệ cơ thể",
            B: "Vận chuyển O₂ và CO₂",
            C: "Đông máu",
            D: "Tiêu diệt vi khuẩn"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 48,
        question: "Sự trao đổi khí ở phổi diễn ra tại:",
        answers: {
            A: "Khí quản",
            B: "Phế quản",
            C: "Phế nang",
            D: "Thanh quản"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 49,
        question: "Enzyme tiêu hóa tinh bột thành đường có trong:",
        answers: {
            A: "Dịch vị",
            B: "Nước bọt",
            C: "Dịch mật",
            D: "Dịch tụy"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 50,
        question: "Thận có chức năng chính là:",
        answers: {
            A: "Tiêu hóa thức ăn",
            B: "Lọc máu và tạo nước tiểu",
            C: "Trao đổi khí",
            D: "Bơm máu"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    }
];

// ==================== CÂU HỎI TIẾNG ANH LỚP 7 ====================
const englishQuestions = [
    // === PRESENT SIMPLE & PRESENT CONTINUOUS ===
    {
        id: 1,
        question: "She _____ to school every day.",
        answers: {
            A: "go",
            B: "goes",
            C: "going",
            D: "is go"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Look! The children _____ in the garden now.",
        answers: {
            A: "play",
            B: "plays",
            C: "are playing",
            D: "is playing"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 3,
        question: "My mother usually _____ dinner at 6 p.m.",
        answers: {
            A: "cook",
            B: "cooks",
            C: "cooking",
            D: "is cooking"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 4,
        question: "_____ she studying English at the moment?",
        answers: {
            A: "Does",
            B: "Do",
            C: "Is",
            D: "Are"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 5,
        question: "Water _____ at 100 degrees Celsius.",
        answers: {
            A: "boil",
            B: "boils",
            C: "is boiling",
            D: "boiled"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === PAST SIMPLE ===
    {
        id: 6,
        question: "I _____ my homework yesterday.",
        answers: {
            A: "do",
            B: "does",
            C: "did",
            D: "done"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 7,
        question: "What is the past tense of 'go'?",
        answers: {
            A: "goed",
            B: "gone",
            C: "went",
            D: "going"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 8,
        question: "They _____ to the cinema last night.",
        answers: {
            A: "don't go",
            B: "didn't go",
            C: "doesn't go",
            D: "wasn't go"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 9,
        question: "_____ you visit your grandparents last weekend?",
        answers: {
            A: "Do",
            B: "Does",
            C: "Did",
            D: "Was"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 10,
        question: "The past tense of 'teach' is:",
        answers: {
            A: "teached",
            B: "taught",
            C: "teaching",
            D: "teaches"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === FUTURE SIMPLE ===
    {
        id: 11,
        question: "I _____ you tomorrow.",
        answers: {
            A: "call",
            B: "called",
            C: "will call",
            D: "calling"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 12,
        question: "She _____ 15 years old next month.",
        answers: {
            A: "is",
            B: "was",
            C: "will be",
            D: "be"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 13,
        question: "_____ they come to the party tonight?",
        answers: {
            A: "Do",
            B: "Did",
            C: "Will",
            D: "Are"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    // === PRESENT PERFECT ===
    {
        id: 14,
        question: "I have _____ to Ha Long Bay twice.",
        answers: {
            A: "be",
            B: "been",
            C: "being",
            D: "was"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 15,
        question: "She has _____ her homework already.",
        answers: {
            A: "finish",
            B: "finishing",
            C: "finished",
            D: "finishes"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 16,
        question: "_____ you ever eaten sushi?",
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
        id: 17,
        question: "They have lived here _____ 2010.",
        answers: {
            A: "for",
            B: "since",
            C: "in",
            D: "at"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 18,
        question: "I have studied English _____ five years.",
        answers: {
            A: "for",
            B: "since",
            C: "in",
            D: "during"
        },
        correct: "A",
        points: 30,
        difficulty: "hard"
    },
    // === COMPARATIVES & SUPERLATIVES ===
    {
        id: 19,
        question: "This book is _____ than that one.",
        answers: {
            A: "interesting",
            B: "more interesting",
            C: "most interesting",
            D: "interestinger"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 20,
        question: "She is the _____ student in our class.",
        answers: {
            A: "tall",
            B: "taller",
            C: "tallest",
            D: "more tall"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 21,
        question: "The comparative form of 'good' is:",
        answers: {
            A: "gooder",
            B: "more good",
            C: "better",
            D: "best"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 22,
        question: "Mount Everest is the _____ mountain in the world.",
        answers: {
            A: "high",
            B: "higher",
            C: "highest",
            D: "most high"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 23,
        question: "This exercise is _____ than the last one.",
        answers: {
            A: "easy",
            B: "easier",
            C: "easiest",
            D: "more easy"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === PREPOSITIONS ===
    {
        id: 24,
        question: "The cat is _____ the table.",
        answers: {
            A: "in",
            B: "on",
            C: "at",
            D: "to"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 25,
        question: "I was born _____ January 15th.",
        answers: {
            A: "in",
            B: "on",
            C: "at",
            D: "for"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 26,
        question: "She arrives _____ school at 7 a.m.",
        answers: {
            A: "in",
            B: "on",
            C: "at",
            D: "to"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 27,
        question: "We have English lessons _____ Monday and Friday.",
        answers: {
            A: "in",
            B: "on",
            C: "at",
            D: "for"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === MODAL VERBS ===
    {
        id: 28,
        question: "You _____ wear a helmet when riding a motorbike.",
        answers: {
            A: "can",
            B: "must",
            C: "may",
            D: "might"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 29,
        question: "_____ I borrow your pen, please?",
        answers: {
            A: "Must",
            B: "Should",
            C: "Can",
            D: "Will"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 30,
        question: "You _____ smoke in the hospital.",
        answers: {
            A: "must",
            B: "mustn't",
            C: "can",
            D: "should"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 31,
        question: "You look tired. You _____ go to bed early.",
        answers: {
            A: "must",
            B: "can",
            C: "should",
            D: "may"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    // === CONDITIONALS (TYPE 1) ===
    {
        id: 32,
        question: "If it _____, we will stay at home.",
        answers: {
            A: "rain",
            B: "rains",
            C: "will rain",
            D: "rained"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 33,
        question: "If you study hard, you _____ pass the exam.",
        answers: {
            A: "will",
            B: "would",
            C: "can",
            D: "are"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 34,
        question: "She will be late if she _____ now.",
        answers: {
            A: "don't leave",
            B: "doesn't leave",
            C: "won't leave",
            D: "didn't leave"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    // === PASSIVE VOICE ===
    {
        id: 35,
        question: "English _____ in many countries.",
        answers: {
            A: "speaks",
            B: "is spoken",
            C: "spoke",
            D: "speaking"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 36,
        question: "The letter _____ yesterday.",
        answers: {
            A: "was sent",
            B: "is sent",
            C: "sent",
            D: "sends"
        },
        correct: "A",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 37,
        question: "This cake _____ by my mother.",
        answers: {
            A: "makes",
            B: "made",
            C: "was made",
            D: "is make"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    // === VOCABULARY ===
    {
        id: 38,
        question: "What does 'environment' mean in Vietnamese?",
        answers: {
            A: "Giải trí",
            B: "Môi trường",
            C: "Phát triển",
            D: "Thiết bị"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 39,
        question: "The opposite of 'expensive' is:",
        answers: {
            A: "cheap",
            B: "rich",
            C: "poor",
            D: "free"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 40,
        question: "A synonym of 'beautiful' is:",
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
        id: 41,
        question: "The antonym of 'noisy' is:",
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
        id: 42,
        question: "'Renewable energy' means:",
        answers: {
            A: "Năng lượng hạt nhân",
            B: "Năng lượng tái tạo",
            C: "Năng lượng hóa thạch",
            D: "Năng lượng điện"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === QUESTION WORDS ===
    {
        id: 43,
        question: "_____ do you go to school? - By bus.",
        answers: {
            A: "What",
            B: "Where",
            C: "How",
            D: "When"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 44,
        question: "_____ is your birthday? - It's in May.",
        answers: {
            A: "What",
            B: "Where",
            C: "How",
            D: "When"
        },
        correct: "D",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 45,
        question: "_____ did you buy that book? - At the bookstore.",
        answers: {
            A: "What",
            B: "Where",
            C: "How",
            D: "When"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    // === ARTICLES ===
    {
        id: 46,
        question: "I have _____ apple and _____ banana.",
        answers: {
            A: "a / a",
            B: "an / a",
            C: "a / an",
            D: "an / an"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 47,
        question: "_____ sun rises in the east.",
        answers: {
            A: "A",
            B: "An",
            C: "The",
            D: "No article"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    // === QUANTIFIERS ===
    {
        id: 48,
        question: "There are _____ students in the classroom.",
        answers: {
            A: "much",
            B: "many",
            C: "a lot",
            D: "any"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 49,
        question: "I don't have _____ money.",
        answers: {
            A: "much",
            B: "many",
            C: "a lot",
            D: "some"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 50,
        question: "Would you like _____ tea?",
        answers: {
            A: "any",
            B: "some",
            C: "many",
            D: "much"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    }
];

// ==================== CÂU HỎI LỊCH SỬ & ĐỊA LÝ LỚP 7 ====================
const historyQuestions = [
    // === LỊCH SỬ THẾ GIỚI TRUNG ĐẠI ===
    {
        id: 1,
        question: "Đế chế La Mã phương Tây sụp đổ vào năm nào?",
        answers: {
            A: "376",
            B: "476",
            C: "576",
            D: "676"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 2,
        question: "Thời kỳ Trung đại ở châu Âu kéo dài từ thế kỷ nào đến thế kỷ nào?",
        answers: {
            A: "Thế kỷ III - X",
            B: "Thế kỷ V - XV",
            C: "Thế kỷ VII - XVII",
            D: "Thế kỷ X - XVIII"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 3,
        question: "Chế độ phong kiến ở châu Âu dựa trên quan hệ giữa:",
        answers: {
            A: "Vua và quan",
            B: "Lãnh chúa và nông nô",
            C: "Thương nhân và thợ thủ công",
            D: "Giáo hoàng và tín đồ"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 4,
        question: "Các cuộc Thập tự chinh diễn ra trong khoảng thời gian nào?",
        answers: {
            A: "Thế kỷ IX - X",
            B: "Thế kỷ XI - XIII",
            C: "Thế kỷ XIV - XV",
            D: "Thế kỷ XVI - XVII"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 5,
        question: "Đế quốc Mông Cổ được thành lập bởi ai?",
        answers: {
            A: "Hốt Tất Liệt",
            B: "Thành Cát Tư Hãn",
            C: "Mông Kha",
            D: "Ngột Lương Hợp Thai"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 6,
        question: "Phong trào Văn hóa Phục Hưng bắt nguồn từ đâu?",
        answers: {
            A: "Pháp",
            B: "Anh",
            C: "Ý",
            D: "Đức"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 7,
        question: "Christopher Columbus phát hiện châu Mỹ vào năm nào?",
        answers: {
            A: "1392",
            B: "1442",
            C: "1492",
            D: "1542"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 8,
        question: "Triều đại phong kiến nổi tiếng nhất của Trung Quốc thời Trung đại là:",
        answers: {
            A: "Nhà Tần",
            B: "Nhà Đường",
            C: "Nhà Tống",
            D: "Nhà Minh"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    // === LỊCH SỬ VIỆT NAM THỜI PHONG KIẾN ===
    {
        id: 9,
        question: "Nhà nước Văn Lang do ai sáng lập?",
        answers: {
            A: "An Dương Vương",
            B: "Hùng Vương",
            C: "Triệu Đà",
            D: "Hai Bà Trưng"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 10,
        question: "Chiến thắng Bạch Đằng năm 938 đánh dấu:",
        answers: {
            A: "Chấm dứt 1000 năm Bắc thuộc",
            B: "Thành lập nhà Lý",
            C: "Đánh bại quân Mông Nguyên",
            D: "Thống nhất đất nước"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 11,
        question: "Lý Công Uẩn dời đô từ Hoa Lư về Thăng Long vào năm nào?",
        answers: {
            A: "1000",
            B: "1010",
            C: "1020",
            D: "1030"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 12,
        question: "Trận Như Nguyệt (1077) do ai chỉ huy đánh bại quân Tống?",
        answers: {
            A: "Lý Thái Tổ",
            B: "Lý Thường Kiệt",
            C: "Trần Hưng Đạo",
            D: "Lê Lợi"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 13,
        question: "Nhà Trần thay thế nhà Lý vào năm nào?",
        answers: {
            A: "1200",
            B: "1225",
            C: "1250",
            D: "1275"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 14,
        question: "Quân Mông Nguyên xâm lược Đại Việt mấy lần?",
        answers: {
            A: "1 lần",
            B: "2 lần",
            C: "3 lần",
            D: "4 lần"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 15,
        question: "Hịch tướng sĩ là tác phẩm của:",
        answers: {
            A: "Lý Thường Kiệt",
            B: "Trần Quốc Tuấn",
            C: "Nguyễn Trãi",
            D: "Lê Lợi"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 16,
        question: "Khởi nghĩa Lam Sơn (1418-1427) do ai lãnh đạo?",
        answers: {
            A: "Trần Hưng Đạo",
            B: "Lê Lợi",
            C: "Nguyễn Huệ",
            D: "Lý Thường Kiệt"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 17,
        question: "Bình Ngô đại cáo được Nguyễn Trãi viết vào năm nào?",
        answers: {
            A: "1418",
            B: "1424",
            C: "1427",
            D: "1430"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 18,
        question: "Vua Quang Trung đại phá quân Thanh vào Tết năm nào?",
        answers: {
            A: "Kỷ Dậu (1789)",
            B: "Mậu Thân (1788)",
            C: "Canh Tuất (1790)",
            D: "Tân Hợi (1791)"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 19,
        question: "Nhà Nguyễn được thành lập vào năm nào?",
        answers: {
            A: "1800",
            B: "1802",
            C: "1804",
            D: "1806"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 20,
        question: "Văn Miếu - Quốc Tử Giám được xây dựng dưới thời vua nào?",
        answers: {
            A: "Lý Thái Tổ",
            B: "Lý Thái Tông",
            C: "Lý Thánh Tông",
            D: "Lý Nhân Tông"
        },
        correct: "C",
        points: 30,
        difficulty: "hard"
    },
    // === ĐỊA LÝ VIỆT NAM ===
    {
        id: 21,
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
        id: 22,
        question: "Việt Nam có đường bờ biển dài khoảng:",
        answers: {
            A: "2.000 km",
            B: "2.600 km",
            C: "3.260 km",
            D: "4.000 km"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 23,
        question: "Đỉnh núi cao nhất Việt Nam là:",
        answers: {
            A: "Phan-xi-păng (3.143m)",
            B: "Ngọc Linh (2.598m)",
            C: "Bà Đen (986m)",
            D: "Tây Côn Lĩnh (2.419m)"
        },
        correct: "A",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 24,
        question: "Sông nào dài nhất chảy qua lãnh thổ Việt Nam?",
        answers: {
            A: "Sông Hồng",
            B: "Sông Mê Kông (Cửu Long)",
            C: "Sông Đà",
            D: "Sông Đồng Nai"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 25,
        question: "Việt Nam có chung đường biên giới trên bộ với:",
        answers: {
            A: "Trung Quốc, Lào",
            B: "Trung Quốc, Campuchia",
            C: "Trung Quốc, Lào, Campuchia",
            D: "Lào, Campuchia, Thái Lan"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 26,
        question: "Đồng bằng lớn nhất Việt Nam là:",
        answers: {
            A: "Đồng bằng sông Hồng",
            B: "Đồng bằng sông Cửu Long",
            C: "Đồng bằng duyên hải miền Trung",
            D: "Đồng bằng Thanh-Nghệ-Tĩnh"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 27,
        question: "Vịnh Hạ Long thuộc tỉnh nào?",
        answers: {
            A: "Hải Phòng",
            B: "Quảng Ninh",
            C: "Thái Bình",
            D: "Nam Định"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 28,
        question: "Khí hậu Việt Nam có đặc điểm:",
        answers: {
            A: "Ôn đới",
            B: "Nhiệt đới gió mùa",
            C: "Hàn đới",
            D: "Cận nhiệt đới"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 29,
        question: "Động Phong Nha - Kẻ Bàng thuộc tỉnh:",
        answers: {
            A: "Quảng Trị",
            B: "Quảng Bình",
            C: "Hà Tĩnh",
            D: "Nghệ An"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 30,
        question: "Thành phố lớn nhất về diện tích ở Việt Nam là:",
        answers: {
            A: "Hà Nội",
            B: "TP. Hồ Chí Minh",
            C: "Đà Nẵng",
            D: "Hải Phòng"
        },
        correct: "A",
        points: 20,
        difficulty: "medium"
    },
    // === ĐỊA LÝ THẾ GIỚI ===
    {
        id: 31,
        question: "Châu lục có diện tích lớn nhất thế giới là:",
        answers: {
            A: "Châu Phi",
            B: "Châu Âu",
            C: "Châu Á",
            D: "Châu Mỹ"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 32,
        question: "Đại dương lớn nhất thế giới là:",
        answers: {
            A: "Đại Tây Dương",
            B: "Thái Bình Dương",
            C: "Ấn Độ Dương",
            D: "Bắc Băng Dương"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 33,
        question: "Quốc gia có dân số đông nhất thế giới là:",
        answers: {
            A: "Trung Quốc",
            B: "Ấn Độ",
            C: "Hoa Kỳ",
            D: "Indonesia"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 34,
        question: "Sông dài nhất thế giới là:",
        answers: {
            A: "Sông Amazon",
            B: "Sông Nile",
            C: "Sông Trường Giang",
            D: "Sông Mississippi"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 35,
        question: "Đỉnh núi cao nhất thế giới là:",
        answers: {
            A: "K2",
            B: "Everest",
            C: "Kilimanjaro",
            D: "Mont Blanc"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 36,
        question: "ASEAN hiện có bao nhiêu quốc gia thành viên?",
        answers: {
            A: "8",
            B: "9",
            C: "10",
            D: "11"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 37,
        question: "Nhật Bản thuộc khu vực nào của châu Á?",
        answers: {
            A: "Đông Nam Á",
            B: "Nam Á",
            C: "Đông Á",
            D: "Trung Á"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 38,
        question: "Sa mạc lớn nhất thế giới là:",
        answers: {
            A: "Sa mạc Gobi",
            B: "Sa mạc Sahara",
            C: "Sa mạc Kalahari",
            D: "Sa mạc Arabia"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 39,
        question: "Kênh đào Suez nối:",
        answers: {
            A: "Đại Tây Dương và Thái Bình Dương",
            B: "Địa Trung Hải và Biển Đỏ",
            C: "Biển Đen và Địa Trung Hải",
            D: "Biển Bắc và Biển Baltic"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 40,
        question: "Quốc gia có diện tích lớn nhất thế giới là:",
        answers: {
            A: "Trung Quốc",
            B: "Canada",
            C: "Hoa Kỳ",
            D: "Nga"
        },
        correct: "D",
        points: 10,
        difficulty: "easy"
    },
    // === ĐỊA LÝ KINH TẾ - XÃ HỘI ===
    {
        id: 41,
        question: "Thủ đô của Nhật Bản là:",
        answers: {
            A: "Osaka",
            B: "Kyoto",
            C: "Tokyo",
            D: "Yokohama"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 42,
        question: "Châu lục có nhiều quốc gia nhất là:",
        answers: {
            A: "Châu Á",
            B: "Châu Âu",
            C: "Châu Phi",
            D: "Châu Mỹ"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 43,
        question: "Kinh tuyến gốc (0°) đi qua thành phố nào?",
        answers: {
            A: "Paris (Pháp)",
            B: "London (Anh)",
            C: "Washington (Mỹ)",
            D: "Berlin (Đức)"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
    },
    {
        id: 44,
        question: "Đường xích đạo chia Trái Đất thành:",
        answers: {
            A: "Bán cầu Đông và Tây",
            B: "Bán cầu Bắc và Nam",
            C: "4 phần bằng nhau",
            D: "Các múi giờ"
        },
        correct: "B",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 45,
        question: "Việt Nam nằm ở múi giờ số mấy?",
        answers: {
            A: "UTC+6",
            B: "UTC+7",
            C: "UTC+8",
            D: "UTC+9"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 46,
        question: "Đơn vị tiền tệ của Nhật Bản là:",
        answers: {
            A: "Won",
            B: "Nhân dân tệ",
            C: "Yên",
            D: "Rupee"
        },
        correct: "C",
        points: 10,
        difficulty: "easy"
    },
    {
        id: 47,
        question: "Quốc gia nào có GDP cao nhất thế giới?",
        answers: {
            A: "Trung Quốc",
            B: "Nhật Bản",
            C: "Hoa Kỳ",
            D: "Đức"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 48,
        question: "Biển Đông là vùng biển thuộc:",
        answers: {
            A: "Đại Tây Dương",
            B: "Ấn Độ Dương",
            C: "Thái Bình Dương",
            D: "Bắc Băng Dương"
        },
        correct: "C",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 49,
        question: "Quần đảo Trường Sa thuộc chủ quyền của Việt Nam nằm ở:",
        answers: {
            A: "Vịnh Bắc Bộ",
            B: "Biển Đông",
            C: "Vịnh Thái Lan",
            D: "Ấn Độ Dương"
        },
        correct: "B",
        points: 20,
        difficulty: "medium"
    },
    {
        id: 50,
        question: "Ngày Môi trường Thế giới là ngày nào?",
        answers: {
            A: "22/4",
            B: "5/6",
            C: "16/9",
            D: "21/3"
        },
        correct: "B",
        points: 30,
        difficulty: "hard"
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
        description: "Đội bạn bị trừ 5 điểm!",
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
    },
    {
        type: "bonus",
        icon: "🎁",
        title: "Phần Thưởng!",
        description: "Đội bạn được cộng thêm 10 điểm!",
        cssClass: "powerup-bonus",
        effectType: "positive"
    },
    {
        type: "steal",
        icon: "🦹",
        title: "Cướp Điểm!",
        description: "Lấy 5 điểm từ đội có điểm cao nhất!",
        cssClass: "powerup-steal",
        effectType: "positive"
    },
    {
        type: "reset",
        icon: "🎲",
        title: "Xáo Trộn!",
        description: "Tất cả các đội được xáo trộn điểm!",
        cssClass: "powerup-reset",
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
