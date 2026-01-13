/* ============================================
   SMART QUIZ - DỮ LIỆU FLASHCARD
   Ngân hàng thẻ ghi nhớ cho học sinh lớp 7
   Mỗi môn có 50 câu, chia thành 5 bộ (10 câu/bộ)
   ============================================ */

// ==================== CẤU HÌNH ====================
const CARDS_PER_SET = 10;  // Số thẻ mỗi bộ
const SETS_PER_SUBJECT = 5; // Số bộ mỗi môn

// ==================== DANH SÁCH MÔN HỌC FLASHCARD ====================
const fcSubjects = [
    {
        id: 'lich-su-dia-ly',
        name: 'Lịch sử & Địa lý',
        icon: '🌏',
        color: 'blue',
        description: 'Khám phá lịch sử và địa lý'
    },
    {
        id: 'khtn',
        name: 'Khoa học tự nhiên',
        icon: '🔬',
        color: 'green',
        description: 'Tìm hiểu thế giới tự nhiên'
    },
    {
        id: 'gdcd',
        name: 'GDCD',
        icon: '⚖️',
        color: 'purple',
        description: 'Giáo dục công dân'
    },
    {
        id: 'ngu-van',
        name: 'Ngữ văn',
        icon: '📚',
        color: 'red',
        description: 'Văn học và ngôn ngữ'
    }
];

// ==================== DỮ LIỆU FLASHCARD ====================
const flashcardsData = {
    'lich-su-dia-ly': [
        // Bộ 1 (1-10)
        { id: 1, question: 'Nhà Trần được thành lập vào năm nào?', answer: 'Nhà Trần được thành lập năm 1226, khi Trần Cảnh lên ngôi vua, mở đầu thời kỳ trị vì của nhà Trần kéo dài 175 năm.', status: 'pending' },
        { id: 2, question: 'Ba lần kháng chiến chống quân Mông - Nguyên diễn ra vào những năm nào?', answer: 'Ba lần kháng chiến: Lần 1 (1258), Lần 2 (1285), Lần 3 (1287-1288). Cả ba lần đều do vua tôi nhà Trần lãnh đạo và giành thắng lợi.', status: 'pending' },
        { id: 3, question: 'Trận Bạch Đằng năm 1288 có ý nghĩa gì?', answer: 'Trận Bạch Đằng 1288 do Trần Hưng Đạo chỉ huy, đánh tan quân Mông - Nguyên, kết thúc hoàn toàn cuộc kháng chiến lần thứ ba, bảo vệ độc lập dân tộc.', status: 'pending' },
        { id: 4, question: 'Hội nghị Diên Hồng (1284) có vai trò gì?', answer: 'Hội nghị Diên Hồng là hội nghị các bô lão đại diện cho nhân dân, đồng lòng quyết tâm "Đánh!" chống quân Mông - Nguyên, thể hiện ý chí toàn dân.', status: 'pending' },
        { id: 5, question: 'Châu Á có bao nhiêu khu vực địa lý chính?', answer: 'Châu Á có 6 khu vực: Đông Á, Đông Nam Á, Nam Á, Tây Á (Trung Đông), Trung Á và Bắc Á (thuộc Nga).', status: 'pending' },
        { id: 6, question: 'Đặc điểm khí hậu nhiệt đới gió mùa là gì?', answer: 'Khí hậu nhiệt đới gió mùa có đặc điểm: nóng quanh năm, có hai mùa rõ rệt (mùa mưa và mùa khô), gió mùa thay đổi theo mùa.', status: 'pending' },
        { id: 7, question: 'Sông Mê Kông chảy qua những quốc gia nào?', answer: 'Sông Mê Kông chảy qua 6 quốc gia: Trung Quốc, Myanmar, Lào, Thái Lan, Campuchia và Việt Nam (đổ ra Biển Đông).', status: 'pending' },
        { id: 8, question: 'Nhà Lý được thành lập năm nào và do ai sáng lập?', answer: 'Nhà Lý được thành lập năm 1009 do Lý Công Uẩn (Lý Thái Tổ) sáng lập. Ông dời đô từ Hoa Lư về Thăng Long (Hà Nội ngày nay).', status: 'pending' },
        { id: 9, question: 'Biển Đông có tầm quan trọng như thế nào với Việt Nam?', answer: 'Biển Đông: có đường bờ biển dài 3.260 km, giàu tài nguyên thủy sản và dầu khí, là tuyến giao thông hàng hải quốc tế quan trọng, có hai quần đảo Hoàng Sa và Trường Sa.', status: 'pending' },
        { id: 10, question: 'Đông Nam Á gồm bao nhiêu quốc gia?', answer: 'Đông Nam Á gồm 11 quốc gia: Việt Nam, Lào, Campuchia, Thái Lan, Myanmar, Malaysia, Singapore, Indonesia, Philippines, Brunei và Timor-Leste.', status: 'pending' },

        // Bộ 2 (11-20)
        { id: 11, question: 'Cuộc khởi nghĩa Hai Bà Trưng diễn ra năm nào?', answer: 'Cuộc khởi nghĩa Hai Bà Trưng diễn ra năm 40, do Trưng Trắc và Trưng Nhị lãnh đạo, đánh đuổi quân Đông Hán, giành độc lập trong 3 năm.', status: 'pending' },
        { id: 12, question: 'Chiến thắng Bạch Đằng năm 938 do ai lãnh đạo?', answer: 'Chiến thắng Bạch Đằng năm 938 do Ngô Quyền lãnh đạo, đánh tan quân Nam Hán, kết thúc hơn 1000 năm Bắc thuộc, mở ra thời kỳ độc lập lâu dài.', status: 'pending' },
        { id: 13, question: 'Đỉnh núi cao nhất Việt Nam là gì?', answer: 'Đỉnh Phan-xi-păng (Fansipan) cao 3.143m, thuộc dãy Hoàng Liên Sơn, tỉnh Lào Cai, được gọi là "Nóc nhà Đông Dương".', status: 'pending' },
        { id: 14, question: 'Vịnh Hạ Long thuộc tỉnh nào?', answer: 'Vịnh Hạ Long thuộc tỉnh Quảng Ninh, được UNESCO công nhận là Di sản Thiên nhiên Thế giới năm 1994 (lần 1) và 2000 (lần 2).', status: 'pending' },
        { id: 15, question: 'Việt Nam có đường biên giới trên bộ với những nước nào?', answer: 'Việt Nam có đường biên giới trên bộ với 3 nước: Trung Quốc (phía Bắc), Lào và Campuchia (phía Tây).', status: 'pending' },
        { id: 16, question: 'Thời kỳ Bắc thuộc kéo dài bao lâu?', answer: 'Thời kỳ Bắc thuộc kéo dài hơn 1000 năm (từ năm 179 TCN đến năm 938), khi nước ta bị các triều đại phong kiến phương Bắc đô hộ.', status: 'pending' },
        { id: 17, question: 'Đồng bằng sông Cửu Long có đặc điểm gì?', answer: 'Đồng bằng sông Cửu Long là đồng bằng lớn nhất Việt Nam, diện tích khoảng 40.000 km², được bồi đắp bởi phù sa sông Mê Kông, là vựa lúa lớn nhất cả nước.', status: 'pending' },
        { id: 18, question: 'Lý Thường Kiệt nổi tiếng với chiến công gì?', answer: 'Lý Thường Kiệt nổi tiếng với chiến thắng chống quân Tống trên sông Như Nguyệt (1077) và bài thơ "Nam quốc sơn hà" - được coi là bản Tuyên ngôn độc lập đầu tiên.', status: 'pending' },
        { id: 19, question: 'ASEAN được thành lập năm nào?', answer: 'ASEAN (Hiệp hội các quốc gia Đông Nam Á) được thành lập ngày 8/8/1967. Việt Nam gia nhập ASEAN ngày 28/7/1995.', status: 'pending' },
        { id: 20, question: 'Cố đô Huế được UNESCO công nhận năm nào?', answer: 'Cố đô Huế được UNESCO công nhận là Di sản Văn hóa Thế giới năm 1993, là di sản đầu tiên của Việt Nam được công nhận.', status: 'pending' },

        // Bộ 3 (21-30)
        { id: 21, question: 'Khởi nghĩa Lam Sơn do ai lãnh đạo?', answer: 'Khởi nghĩa Lam Sơn (1418-1427) do Lê Lợi lãnh đạo, đánh đuổi quân Minh, giành độc lập và thành lập nhà Lê sơ.', status: 'pending' },
        { id: 22, question: 'Nguyễn Trãi có vai trò gì trong khởi nghĩa Lam Sơn?', answer: 'Nguyễn Trãi là mưu sĩ của Lê Lợi, soạn "Bình Ngô đại cáo" - bản tuyên ngôn độc lập thứ hai của dân tộc sau chiến thắng quân Minh.', status: 'pending' },
        { id: 23, question: 'Dãy núi Trường Sơn có đặc điểm gì?', answer: 'Dãy Trường Sơn chạy dọc miền Trung Việt Nam, dài khoảng 1.100 km, là ranh giới tự nhiên giữa Việt Nam và Lào, chia cắt đồng bằng ven biển và cao nguyên.', status: 'pending' },
        { id: 24, question: 'Sông Hồng bắt nguồn từ đâu?', answer: 'Sông Hồng bắt nguồn từ tỉnh Vân Nam (Trung Quốc), chảy qua Việt Nam và đổ ra vịnh Bắc Bộ, dài 1.149 km, trong đó 510 km chảy qua Việt Nam.', status: 'pending' },
        { id: 25, question: 'Nhà Nguyễn được thành lập năm nào?', answer: 'Nhà Nguyễn được thành lập năm 1802 do Nguyễn Ánh (Gia Long) sáng lập, đóng đô ở Phú Xuân (Huế), là triều đại phong kiến cuối cùng của Việt Nam.', status: 'pending' },
        { id: 26, question: 'Tây Nguyên gồm những tỉnh nào?', answer: 'Tây Nguyên gồm 5 tỉnh: Kon Tum, Gia Lai, Đắk Lắk, Đắk Nông và Lâm Đồng. Đây là vùng cao nguyên bazan, thích hợp trồng cà phê, cao su.', status: 'pending' },
        { id: 27, question: 'Phố cổ Hội An thuộc tỉnh nào?', answer: 'Phố cổ Hội An thuộc tỉnh Quảng Nam, được UNESCO công nhận là Di sản Văn hóa Thế giới năm 1999.', status: 'pending' },
        { id: 28, question: 'Diện tích Việt Nam là bao nhiêu?', answer: 'Diện tích Việt Nam khoảng 331.212 km², dân số khoảng 100 triệu người (2023), xếp thứ 15 thế giới về dân số.', status: 'pending' },
        { id: 29, question: 'Cuộc kháng chiến chống Pháp kết thúc năm nào?', answer: 'Cuộc kháng chiến chống Pháp kết thúc năm 1954 với chiến thắng Điện Biên Phủ (7/5/1954) và Hiệp định Genève được ký kết (21/7/1954).', status: 'pending' },
        { id: 30, question: 'Thủ đô Hà Nội có lịch sử bao nhiêu năm?', answer: 'Thủ đô Hà Nội có lịch sử hơn 1000 năm, từ năm 1010 khi Lý Thái Tổ dời đô từ Hoa Lư về Thăng Long (tên gọi cũ của Hà Nội).', status: 'pending' },

        // Bộ 4 (31-40)
        { id: 31, question: 'Cách mạng tháng Tám diễn ra năm nào?', answer: 'Cách mạng tháng Tám diễn ra tháng 8/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập ngày 2/9/1945, khai sinh nước Việt Nam Dân chủ Cộng hòa.', status: 'pending' },
        { id: 32, question: 'Đảo Phú Quốc thuộc tỉnh nào?', answer: 'Đảo Phú Quốc thuộc tỉnh Kiên Giang, là đảo lớn nhất Việt Nam với diện tích khoảng 574 km², nổi tiếng với nước mắm và du lịch biển.', status: 'pending' },
        { id: 33, question: 'Núi Bà Đen cao bao nhiêu mét?', answer: 'Núi Bà Đen cao 986m, thuộc tỉnh Tây Ninh, là ngọn núi cao nhất Nam Bộ, có hệ thống cáp treo và là điểm du lịch tâm linh nổi tiếng.', status: 'pending' },
        { id: 34, question: 'Nhật Bản thuộc khu vực nào của châu Á?', answer: 'Nhật Bản thuộc khu vực Đông Á, là quốc đảo gồm 4 đảo lớn: Honshu, Hokkaido, Kyushu và Shikoku, cùng hàng nghìn đảo nhỏ.', status: 'pending' },
        { id: 35, question: 'Ấn Độ có dân số đứng thứ mấy thế giới?', answer: 'Ấn Độ có dân số đông nhất thế giới (vượt Trung Quốc năm 2023), với hơn 1,4 tỷ người, thuộc khu vực Nam Á.', status: 'pending' },
        { id: 36, question: 'Quần đảo Hoàng Sa thuộc chủ quyền của nước nào?', answer: 'Quần đảo Hoàng Sa thuộc chủ quyền của Việt Nam, nằm ở Biển Đông, có vị trí chiến lược quan trọng và giàu tài nguyên.', status: 'pending' },
        { id: 37, question: 'Văn Miếu - Quốc Tử Giám được xây dựng năm nào?', answer: 'Văn Miếu được xây năm 1070 (thời Lý Thánh Tông), Quốc Tử Giám được xây năm 1076, là trường đại học đầu tiên của Việt Nam.', status: 'pending' },
        { id: 38, question: 'Thành nhà Hồ thuộc tỉnh nào?', answer: 'Thành nhà Hồ thuộc tỉnh Thanh Hóa, được xây dựng năm 1397 bằng đá, là Di sản Văn hóa Thế giới UNESCO (2011).', status: 'pending' },
        { id: 39, question: 'Đồng bằng sông Hồng có diện tích bao nhiêu?', answer: 'Đồng bằng sông Hồng có diện tích khoảng 15.000 km², được bồi đắp bởi hệ thống sông Hồng và sông Thái Bình, là vựa lúa lớn thứ hai cả nước.', status: 'pending' },
        { id: 40, question: 'Trung Quốc có dân số bao nhiêu?', answer: 'Trung Quốc có dân số khoảng 1,4 tỷ người, là quốc gia đông dân thứ hai thế giới (sau Ấn Độ), thuộc khu vực Đông Á.', status: 'pending' },

        // Bộ 5 (41-50)
        { id: 41, question: 'Động Phong Nha - Kẻ Bàng thuộc tỉnh nào?', answer: 'Động Phong Nha - Kẻ Bàng thuộc tỉnh Quảng Bình, được UNESCO công nhận là Di sản Thiên nhiên Thế giới (2003), có hang Sơn Đoòng - hang động lớn nhất thế giới.', status: 'pending' },
        { id: 42, question: 'Chiến thắng Điện Biên Phủ diễn ra trong bao lâu?', answer: 'Chiến dịch Điện Biên Phủ kéo dài 56 ngày đêm (từ 13/3 đến 7/5/1954), do Đại tướng Võ Nguyên Giáp chỉ huy, đánh bại quân Pháp.', status: 'pending' },
        { id: 43, question: 'Khu di tích Mỹ Sơn thuộc tỉnh nào?', answer: 'Khu di tích Mỹ Sơn thuộc tỉnh Quảng Nam, là thánh địa của vương quốc Chăm-pa, được UNESCO công nhận năm 1999.', status: 'pending' },
        { id: 44, question: 'Sông Đà bắt nguồn từ đâu?', answer: 'Sông Đà bắt nguồn từ tỉnh Vân Nam (Trung Quốc), chảy vào Việt Nam qua tỉnh Lai Châu, là phụ lưu lớn nhất của sông Hồng.', status: 'pending' },
        { id: 45, question: 'Hồ Ba Bể thuộc tỉnh nào?', answer: 'Hồ Ba Bể thuộc tỉnh Bắc Kạn, là hồ nước ngọt tự nhiên lớn nhất Việt Nam, được công nhận là Vườn Quốc gia và Di sản ASEAN.', status: 'pending' },
        { id: 46, question: 'Vua Quang Trung đại phá quân Thanh năm nào?', answer: 'Vua Quang Trung đại phá quân Thanh vào Tết Kỷ Dậu (1789), giải phóng Thăng Long chỉ trong 5 ngày, là chiến công hiển hách nhất trong lịch sử.', status: 'pending' },
        { id: 47, question: 'Indonesia có bao nhiêu đảo?', answer: 'Indonesia có hơn 17.000 đảo, là quốc đảo lớn nhất thế giới, thuộc khu vực Đông Nam Á, dân số đông nhất ASEAN (khoảng 275 triệu người).', status: 'pending' },
        { id: 48, question: 'Cao nguyên Đắk Lắk nổi tiếng với sản phẩm gì?', answer: 'Cao nguyên Đắk Lắk nổi tiếng với cà phê Buôn Ma Thuột, là vùng sản xuất cà phê lớn nhất Việt Nam, đất đỏ bazan màu mỡ.', status: 'pending' },
        { id: 49, question: 'Thác Bản Giốc thuộc tỉnh nào?', answer: 'Thác Bản Giốc thuộc tỉnh Cao Bằng, là thác nước lớn nhất Việt Nam và thứ 4 thế giới trong các thác nước xuyên biên giới (Việt-Trung).', status: 'pending' },
        { id: 50, question: 'Đèo Hải Vân nằm giữa hai tỉnh/thành phố nào?', answer: 'Đèo Hải Vân nằm giữa Thừa Thiên Huế và Đà Nẵng, cao 496m, dài 21km, được mệnh danh là "Thiên hạ đệ nhất hùng quan".', status: 'pending' }
    ],
    'khtn': [
        // Bộ 1 (1-10)
        { id: 1, question: 'Tế bào là gì?', answer: 'Tế bào là đơn vị cấu trúc và chức năng cơ bản của mọi sinh vật sống. Tế bào có thể thực hiện các hoạt động sống như trao đổi chất, sinh trưởng, sinh sản.', status: 'pending' },
        { id: 2, question: 'Cấu tạo cơ bản của tế bào động vật gồm những gì?', answer: 'Tế bào động vật gồm: Màng tế bào (bao bọc bên ngoài), Tế bào chất (chứa các bào quan), Nhân tế bào (chứa vật chất di truyền ADN).', status: 'pending' },
        { id: 3, question: 'Sự khác biệt giữa tế bào thực vật và tế bào động vật?', answer: 'Tế bào thực vật có thêm: Thành tế bào (cellulose), Lục lạp (quang hợp), Không bào lớn. Tế bào động vật không có các thành phần này.', status: 'pending' },
        { id: 4, question: 'Nguyên tử được cấu tạo từ những gì?', answer: 'Nguyên tử gồm: Hạt nhân (chứa proton mang điện dương và neutron không mang điện) và Lớp vỏ electron (mang điện âm chuyển động xung quanh hạt nhân).', status: 'pending' },
        { id: 5, question: 'Quang hợp là gì?', answer: 'Quang hợp là quá trình cây xanh sử dụng ánh sáng, nước và khí CO₂ để tạo ra chất hữu cơ (glucose) và giải phóng khí O₂. Diễn ra ở lục lạp.', status: 'pending' },
        { id: 6, question: 'Hô hấp tế bào là gì?', answer: 'Hô hấp tế bào là quá trình phân giải chất hữu cơ (glucose) thành CO₂, H₂O và giải phóng năng lượng (ATP) cho hoạt động sống của tế bào.', status: 'pending' },
        { id: 7, question: 'Thế nào là chất tinh khiết và hỗn hợp?', answer: 'Chất tinh khiết: chỉ gồm một loại chất, có tính chất nhất định (nước cất). Hỗn hợp: gồm hai hay nhiều chất trộn lẫn (nước biển, không khí).', status: 'pending' },
        { id: 8, question: 'Nhiệt độ sôi của nước là bao nhiêu?', answer: 'Nhiệt độ sôi của nước tinh khiết ở áp suất khí quyển chuẩn (1 atm) là 100°C hay 212°F hay 373K.', status: 'pending' },
        { id: 9, question: 'Phân biệt sinh vật đơn bào và đa bào?', answer: 'Sinh vật đơn bào: cơ thể chỉ có một tế bào (vi khuẩn, trùng roi). Sinh vật đa bào: cơ thể có nhiều tế bào (người, động vật, thực vật).', status: 'pending' },
        { id: 10, question: 'Các cấp độ tổ chức của cơ thể đa bào theo thứ tự?', answer: 'Thứ tự từ nhỏ đến lớn: Tế bào → Mô → Cơ quan → Hệ cơ quan → Cơ thể. Mỗi cấp độ có cấu trúc và chức năng riêng.', status: 'pending' },

        // Bộ 2 (11-20)
        { id: 11, question: 'Đơn vị đo cường độ dòng điện là gì?', answer: 'Đơn vị đo cường độ dòng điện là Ampe (A), ký hiệu I. Dụng cụ đo là ampe kế, mắc nối tiếp vào mạch điện.', status: 'pending' },
        { id: 12, question: 'Công thức hóa học của nước là gì?', answer: 'Công thức hóa học của nước là H₂O, nghĩa là 1 phân tử nước gồm 2 nguyên tử Hydro liên kết với 1 nguyên tử Oxy.', status: 'pending' },
        { id: 13, question: 'Khí nào chiếm tỉ lệ cao nhất trong không khí?', answer: 'Khí Nitơ (N₂) chiếm khoảng 78% thể tích không khí. Khí Oxy (O₂) chiếm khoảng 21%, còn lại là CO₂, hơi nước và các khí khác.', status: 'pending' },
        { id: 14, question: 'pH = 7 biểu thị môi trường gì?', answer: 'pH = 7 biểu thị môi trường trung tính. pH < 7 là môi trường axit. pH > 7 là môi trường bazơ (kiềm).', status: 'pending' },
        { id: 15, question: 'Ánh sáng truyền trong chân không với vận tốc bao nhiêu?', answer: 'Ánh sáng truyền trong chân không với vận tốc khoảng 300.000 km/s, đây là vận tốc lớn nhất trong tự nhiên.', status: 'pending' },
        { id: 16, question: 'Định luật bảo toàn khối lượng phát biểu như thế nào?', answer: 'Trong một phản ứng hóa học, tổng khối lượng các chất tham gia phản ứng bằng tổng khối lượng các sản phẩm tạo thành.', status: 'pending' },
        { id: 17, question: 'Hiện tượng cầu vồng xảy ra do đâu?', answer: 'Cầu vồng xảy ra do ánh sáng trắng mặt trời bị khúc xạ và tán sắc khi đi qua các giọt nước mưa, phân tách thành 7 màu.', status: 'pending' },
        { id: 18, question: 'Vitamin D được tổng hợp như thế nào?', answer: 'Vitamin D được tổng hợp khi da tiếp xúc với ánh nắng mặt trời (tia UV). Vitamin D giúp hấp thu canxi, quan trọng cho xương và răng.', status: 'pending' },
        { id: 19, question: 'Đơn vị đo điện trở là gì?', answer: 'Đơn vị đo điện trở là Ôm (Ω), ký hiệu R. Điện trở đặc trưng cho khả năng cản trở dòng điện của vật dẫn.', status: 'pending' },
        { id: 20, question: 'Nguyên tố Oxy có số hiệu nguyên tử là bao nhiêu?', answer: 'Nguyên tố Oxy có số hiệu nguyên tử là 8, nghĩa là có 8 proton trong hạt nhân và 8 electron ở lớp vỏ.', status: 'pending' },

        // Bộ 3 (21-30)
        { id: 21, question: 'ADN là viết tắt của từ gì?', answer: 'ADN là viết tắt của Axit Deoxyribonucleic, là vật chất di truyền chứa thông tin quy định các đặc điểm của sinh vật.', status: 'pending' },
        { id: 22, question: 'Công thức tính vận tốc là gì?', answer: 'Công thức: v = s/t, trong đó v là vận tốc (m/s), s là quãng đường (m), t là thời gian (s).', status: 'pending' },
        { id: 23, question: 'Nhiệt độ đông đặc của nước là bao nhiêu?', answer: 'Nhiệt độ đông đặc của nước tinh khiết ở áp suất chuẩn là 0°C (32°F hay 273K). Dưới nhiệt độ này, nước chuyển sang thể rắn (đá).', status: 'pending' },
        { id: 24, question: 'Lực là gì?', answer: 'Lực là tác dụng của vật này lên vật khác, có thể làm thay đổi vận tốc hoặc làm biến dạng vật. Đơn vị đo lực là Newton (N).', status: 'pending' },
        { id: 25, question: 'Công thức hóa học của muối ăn là gì?', answer: 'Công thức hóa học của muối ăn là NaCl (Natri Clorua), gồm 1 nguyên tử Natri liên kết với 1 nguyên tử Clo.', status: 'pending' },
        { id: 26, question: 'Ti thể có chức năng gì?', answer: 'Ti thể (Mitochondria) là "nhà máy năng lượng" của tế bào, nơi diễn ra hô hấp tế bào để tạo ra ATP - năng lượng cho các hoạt động sống.', status: 'pending' },
        { id: 27, question: 'Phản xạ ánh sáng là gì?', answer: 'Phản xạ ánh sáng là hiện tượng ánh sáng bị đổi hướng khi gặp bề mặt phản xạ. Góc phản xạ bằng góc tới.', status: 'pending' },
        { id: 28, question: 'Nguyên tố hóa học phổ biến nhất trong vỏ Trái Đất?', answer: 'Nguyên tố Oxy (O) là nguyên tố phổ biến nhất trong vỏ Trái Đất, chiếm khoảng 46% khối lượng vỏ Trái Đất.', status: 'pending' },
        { id: 29, question: 'Enzyme là gì?', answer: 'Enzyme là chất xúc tác sinh học (protein), giúp tăng tốc độ các phản ứng hóa học trong cơ thể mà không bị biến đổi sau phản ứng.', status: 'pending' },
        { id: 30, question: 'Công thức tính khối lượng riêng?', answer: 'Công thức: D = m/V, trong đó D là khối lượng riêng (kg/m³), m là khối lượng (kg), V là thể tích (m³).', status: 'pending' },

        // Bộ 4 (31-40)
        { id: 31, question: 'Hiện tượng quang hợp diễn ra ở đâu trong tế bào?', answer: 'Quang hợp diễn ra ở lục lạp (chloroplast) trong tế bào thực vật, nơi chứa chất diệp lục (chlorophyll) hấp thu ánh sáng.', status: 'pending' },
        { id: 32, question: 'Điện tích của electron là gì?', answer: 'Electron mang điện tích âm (-), có độ lớn bằng 1,6 × 10⁻¹⁹ Coulomb. Proton mang điện tích dương (+) có độ lớn tương đương.', status: 'pending' },
        { id: 33, question: 'Hệ tuần hoàn có chức năng gì?', answer: 'Hệ tuần hoàn vận chuyển máu đi khắp cơ thể, cung cấp oxy và chất dinh dưỡng cho các tế bào, đồng thời mang chất thải đi.', status: 'pending' },
        { id: 34, question: 'Công thức hóa học của khí cacbonic?', answer: 'Công thức hóa học của khí cacbonic (carbon dioxide) là CO₂, gồm 1 nguyên tử Carbon liên kết với 2 nguyên tử Oxy.', status: 'pending' },
        { id: 35, question: 'Thấu kính hội tụ có đặc điểm gì?', answer: 'Thấu kính hội tụ dày ở giữa, mỏng ở rìa, có khả năng hội tụ các tia sáng song song vào một điểm gọi là tiêu điểm.', status: 'pending' },
        { id: 36, question: 'Hệ hô hấp gồm những cơ quan nào?', answer: 'Hệ hô hấp gồm: mũi, họng, thanh quản, khí quản, phế quản và phổi. Chức năng trao đổi O₂ và CO₂ giữa cơ thể và môi trường.', status: 'pending' },
        { id: 37, question: 'Định luật Ôm phát biểu như thế nào?', answer: 'Định luật Ôm: Cường độ dòng điện qua dây dẫn tỉ lệ thuận với hiệu điện thế và tỉ lệ nghịch với điện trở. Công thức: I = U/R.', status: 'pending' },
        { id: 38, question: 'Protein có vai trò gì trong cơ thể?', answer: 'Protein là thành phần cấu tạo tế bào, enzyme, hormone; tham gia vận chuyển chất, bảo vệ cơ thể (kháng thể) và cung cấp năng lượng.', status: 'pending' },
        { id: 39, question: 'Âm thanh truyền trong môi trường nào nhanh nhất?', answer: 'Âm thanh truyền nhanh nhất trong chất rắn, chậm hơn trong chất lỏng và chậm nhất trong chất khí. Âm thanh không truyền được trong chân không.', status: 'pending' },
        { id: 40, question: 'Axit có tính chất gì?', answer: 'Axit có vị chua, làm quỳ tím chuyển đỏ, tác dụng với kim loại giải phóng khí H₂, tác dụng với bazơ tạo muối và nước.', status: 'pending' },

        // Bộ 5 (41-50)
        { id: 41, question: 'Gen là gì?', answer: 'Gen là đoạn ADN mang thông tin quy định một tính trạng của sinh vật. Gen được truyền từ bố mẹ sang con cái qua sinh sản.', status: 'pending' },
        { id: 42, question: 'Công thức tính công cơ học?', answer: 'Công thức: A = F × s, trong đó A là công (J), F là lực tác dụng (N), s là quãng đường dịch chuyển theo hướng lực (m).', status: 'pending' },
        { id: 43, question: 'Bazơ có tính chất gì?', answer: 'Bazơ có vị đắng, làm quỳ tím chuyển xanh, tác dụng với axit tạo muối và nước, dung dịch bazơ có pH > 7.', status: 'pending' },
        { id: 44, question: 'Khúc xạ ánh sáng là gì?', answer: 'Khúc xạ ánh sáng là hiện tượng ánh sáng bị đổi hướng khi truyền qua mặt phân cách hai môi trường trong suốt khác nhau.', status: 'pending' },
        { id: 45, question: 'Nhiễm sắc thể là gì?', answer: 'Nhiễm sắc thể là cấu trúc trong nhân tế bào, chứa ADN và protein, mang thông tin di truyền. Người có 46 nhiễm sắc thể (23 cặp).', status: 'pending' },
        { id: 46, question: 'Công thức tính áp suất?', answer: 'Công thức: p = F/S, trong đó p là áp suất (Pa), F là lực ép vuông góc (N), S là diện tích bị ép (m²).', status: 'pending' },
        { id: 47, question: 'Quá trình nguyên phân là gì?', answer: 'Nguyên phân là quá trình phân chia tế bào, từ 1 tế bào mẹ tạo ra 2 tế bào con có bộ nhiễm sắc thể giống hệt tế bào mẹ.', status: 'pending' },
        { id: 48, question: 'Kim loại nào dẫn điện tốt nhất?', answer: 'Bạc (Ag) là kim loại dẫn điện tốt nhất, tiếp theo là đồng (Cu) và vàng (Au). Đồng thường được dùng làm dây điện vì rẻ hơn bạc.', status: 'pending' },
        { id: 49, question: 'Hệ tiêu hóa có chức năng gì?', answer: 'Hệ tiêu hóa biến đổi thức ăn thành các chất dinh dưỡng đơn giản để cơ thể hấp thu, đồng thời thải các chất cặn bã ra ngoài.', status: 'pending' },
        { id: 50, question: 'Hiệu điện thế là gì?', answer: 'Hiệu điện thế là sự chênh lệch điện thế giữa hai điểm, tạo ra dòng điện chạy trong mạch. Đơn vị đo là Vôn (V), dụng cụ đo là vôn kế.', status: 'pending' }
    ],
    'gdcd': [
        // Bộ 1 (1-10)
        { id: 1, question: 'Tự hào về truyền thống gia đình, dòng họ thể hiện như thế nào?', answer: 'Thể hiện qua: tìm hiểu và gìn giữ truyền thống tốt đẹp, phát huy truyền thống, giới thiệu với mọi người, không làm điều tổn hại đến danh dự gia đình.', status: 'pending' },
        { id: 2, question: 'Thế nào là yêu thương con người?', answer: 'Yêu thương con người là quan tâm, chia sẻ, giúp đỡ người khác, đặc biệt là những người gặp khó khăn, hoạn nạn, không phân biệt đối xử.', status: 'pending' },
        { id: 3, question: 'Tôn trọng sự đa dạng của các dân tộc là gì?', answer: 'Là thái độ công nhận, chấp nhận sự khác biệt về văn hóa, phong tục, tập quán, ngôn ngữ của các dân tộc; không phân biệt, kỳ thị dân tộc.', status: 'pending' },
        { id: 4, question: 'Học tập tự giác, tích cực có ý nghĩa gì?', answer: 'Giúp tiếp thu kiến thức hiệu quả, phát triển tư duy độc lập, hình thành thói quen tốt, đạt kết quả học tập cao, chuẩn bị tốt cho tương lai.', status: 'pending' },
        { id: 5, question: 'Thế nào là giữ chữ tín?', answer: 'Giữ chữ tín là coi trọng lòng tin của người khác, thực hiện đúng lời hứa, giữ lời nói, đúng hẹn, hoàn thành nhiệm vụ được giao.', status: 'pending' },
        { id: 6, question: 'Pháp luật là gì?', answer: 'Pháp luật là hệ thống quy tắc xử sự chung do Nhà nước ban hành, được Nhà nước bảo đảm thực hiện, mang tính bắt buộc đối với mọi người.', status: 'pending' },
        { id: 7, question: 'Quyền và nghĩa vụ của công dân trong gia đình là gì?', answer: 'Quyền: được yêu thương, chăm sóc, giáo dục. Nghĩa vụ: kính trọng, vâng lời ông bà cha mẹ; yêu thương anh chị em; giúp đỡ việc nhà phù hợp lứa tuổi.', status: 'pending' },
        { id: 8, question: 'Thế nào là sống trung thực?', answer: 'Sống trung thực là luôn nói đúng sự thật, không gian dối, không che giấu sự thật, dám nhận lỗi khi mắc sai lầm, không tham lam của người khác.', status: 'pending' },
        { id: 9, question: 'Ý nghĩa của tiết kiệm?', answer: 'Tiết kiệm giúp: tích lũy của cải cho bản thân và gia đình, bảo vệ tài nguyên thiên nhiên, rèn luyện đức tính tốt, tránh lãng phí.', status: 'pending' },
        { id: 10, question: 'Tôn trọng kỷ luật là gì?', answer: 'Tôn trọng kỷ luật là tự giác chấp hành những quy định chung của tập thể, tổ chức, cộng đồng; thực hiện đúng nội quy, quy chế nơi học tập, sinh hoạt.', status: 'pending' },

        // Bộ 2 (11-20)
        { id: 11, question: 'Thế nào là tự tin?', answer: 'Tự tin là tin tưởng vào khả năng của bản thân, chủ động trong mọi việc, dám nghĩ dám làm, không hoang mang lo lắng trước khó khăn.', status: 'pending' },
        { id: 12, question: 'Khoan dung là gì?', answer: 'Khoan dung là rộng lòng tha thứ cho người khác khi họ biết hối lỗi, không chấp nhặt, định kiến, biết thông cảm và tạo điều kiện cho người khác sửa chữa.', status: 'pending' },
        { id: 13, question: 'Tại sao phải tôn trọng người khác?', answer: 'Tôn trọng người khác giúp: xây dựng mối quan hệ tốt đẹp, được người khác tôn trọng lại, tạo môi trường sống hòa thuận, thể hiện người có văn hóa.', status: 'pending' },
        { id: 14, question: 'Thế nào là sống có trách nhiệm?', answer: 'Sống có trách nhiệm là làm tròn bổn phận, nghĩa vụ của mình; dám chịu trách nhiệm về hành động của bản thân; không đổ lỗi cho người khác.', status: 'pending' },
        { id: 15, question: 'Quyền được bảo vệ, chăm sóc của trẻ em là gì?', answer: 'Trẻ em có quyền: được bảo vệ tính mạng, sức khỏe, nhân phẩm; được chăm sóc sức khỏe; được sống trong môi trường an toàn, lành mạnh.', status: 'pending' },
        { id: 16, question: 'Nghĩa vụ của công dân đối với Tổ quốc là gì?', answer: 'Công dân có nghĩa vụ: bảo vệ Tổ quốc, xây dựng quốc phòng toàn dân, thực hiện nghĩa vụ quân sự, tham gia bảo vệ an ninh, trật tự.', status: 'pending' },
        { id: 17, question: 'Thế nào là tự lập?', answer: 'Tự lập là tự làm lấy, tự lo liệu cuộc sống của mình bằng sức lao động của bản thân, không ỷ lại, phụ thuộc vào người khác.', status: 'pending' },
        { id: 18, question: 'Bạo lực học đường là gì?', answer: 'Bạo lực học đường là hành vi bắt nạt, đánh đập, xúc phạm, đe dọa, cô lập... giữa học sinh với nhau trong môi trường học đường.', status: 'pending' },
        { id: 19, question: 'Thế nào là sống giản dị?', answer: 'Sống giản dị là không cầu kỳ, xa hoa; ăn mặc, sinh hoạt phù hợp với điều kiện gia đình và xã hội; không khoe khoang, phô trương.', status: 'pending' },
        { id: 20, question: 'Quyền tự do tín ngưỡng, tôn giáo là gì?', answer: 'Công dân có quyền theo hoặc không theo một tín ngưỡng, tôn giáo nào; quyền thực hành các nghi lễ tôn giáo; Nhà nước bảo hộ các cơ sở thờ tự.', status: 'pending' },

        // Bộ 3 (21-30)
        { id: 21, question: 'Công bằng xã hội là gì?', answer: 'Công bằng xã hội là mọi người đều bình đẳng trước pháp luật, có cơ hội như nhau trong học tập, lao động; được đối xử công bằng, không phân biệt.', status: 'pending' },
        { id: 22, question: 'Thế nào là lòng biết ơn?', answer: 'Lòng biết ơn là ghi nhớ công ơn người đã giúp đỡ mình, thể hiện qua lời nói, hành động đền đáp; biết ơn ông bà, cha mẹ, thầy cô, những người có công với đất nước.', status: 'pending' },
        { id: 23, question: 'Quyền bất khả xâm phạm về thân thể là gì?', answer: 'Không ai được xâm phạm thân thể người khác. Việc bắt, giam giữ người phải theo quy định của pháp luật, nghiêm cấm tra tấn, bạo lực, xúc phạm.', status: 'pending' },
        { id: 24, question: 'Thế nào là đoàn kết, tương trợ?', answer: 'Đoàn kết, tương trợ là cùng nhau hợp tác, giúp đỡ lẫn nhau trong học tập, lao động và cuộc sống; chia sẻ khó khăn, hỗ trợ khi cần thiết.', status: 'pending' },
        { id: 25, question: 'Ý nghĩa của việc bảo vệ môi trường?', answer: 'Bảo vệ môi trường giúp: bảo vệ sức khỏe con người, duy trì cân bằng sinh thái, bảo tồn tài nguyên cho thế hệ tương lai, phát triển bền vững.', status: 'pending' },
        { id: 26, question: 'Thế nào là liêm khiết?', answer: 'Liêm khiết là trong sạch, không tham lam, không lợi dụng chức vụ để trục lợi, sống bằng lao động chính đáng của mình.', status: 'pending' },
        { id: 27, question: 'Quyền học tập của công dân là gì?', answer: 'Mọi công dân đều có quyền học tập, được bình đẳng về cơ hội học tập. Nhà nước tạo điều kiện để công dân được học tập, phát triển.', status: 'pending' },
        { id: 28, question: 'Thế nào là chí công vô tư?', answer: 'Chí công vô tư là đặt lợi ích chung lên trên lợi ích cá nhân, công bằng, không thiên vị, không vì tình cảm riêng mà làm sai nguyên tắc.', status: 'pending' },
        { id: 29, question: 'Nghĩa vụ nộp thuế có ý nghĩa gì?', answer: 'Nộp thuế là nghĩa vụ của công dân, góp phần xây dựng ngân sách nhà nước, phục vụ phát triển kinh tế - xã hội, quốc phòng - an ninh.', status: 'pending' },
        { id: 30, question: 'Thế nào là có ý thức pháp luật?', answer: 'Có ý thức pháp luật là hiểu biết pháp luật, tôn trọng pháp luật, tự giác chấp hành pháp luật và đấu tranh với các hành vi vi phạm pháp luật.', status: 'pending' },

        // Bộ 4 (31-40)
        { id: 31, question: 'Quyền khiếu nại, tố cáo là gì?', answer: 'Công dân có quyền khiếu nại các quyết định hành chính sai trái; có quyền tố cáo các hành vi vi phạm pháp luật của cá nhân, tổ chức.', status: 'pending' },
        { id: 32, question: 'Thế nào là năng động, sáng tạo?', answer: 'Năng động là tích cực, chủ động tìm cách giải quyết công việc. Sáng tạo là tìm ra cách làm mới, hiệu quả hơn, không rập khuôn, máy móc.', status: 'pending' },
        { id: 33, question: 'Ý nghĩa của lao động?', answer: 'Lao động giúp: tạo ra của cải vật chất cho xã hội, rèn luyện phẩm chất đạo đức, phát triển bản thân, là nghĩa vụ và quyền lợi của công dân.', status: 'pending' },
        { id: 34, question: 'Thế nào là hợp tác?', answer: 'Hợp tác là cùng nhau làm việc, cùng giúp đỡ nhau để đạt mục tiêu chung. Hợp tác giúp phát huy sức mạnh tập thể, học hỏi lẫn nhau.', status: 'pending' },
        { id: 35, question: 'Quyền bầu cử, ứng cử là gì?', answer: 'Công dân đủ 18 tuổi có quyền bầu cử, đủ 21 tuổi có quyền ứng cử vào Quốc hội và Hội đồng nhân dân các cấp.', status: 'pending' },
        { id: 36, question: 'Thế nào là làm việc có kế hoạch?', answer: 'Làm việc có kế hoạch là xác định mục tiêu, sắp xếp công việc theo thứ tự ưu tiên, phân bổ thời gian hợp lý, theo dõi tiến độ thực hiện.', status: 'pending' },
        { id: 37, question: 'Ý nghĩa của hòa bình?', answer: 'Hòa bình là điều kiện để phát triển kinh tế - xã hội, bảo đảm cuộc sống an toàn, hạnh phúc cho con người. Bảo vệ hòa bình là trách nhiệm của mọi người.', status: 'pending' },
        { id: 38, question: 'Thế nào là dân chủ?', answer: 'Dân chủ là quyền làm chủ của nhân dân, được tham gia quản lý nhà nước và xã hội, được bày tỏ ý kiến về các vấn đề quan trọng.', status: 'pending' },
        { id: 39, question: 'Nghĩa vụ bảo vệ tài sản nhà nước là gì?', answer: 'Công dân có nghĩa vụ bảo vệ tài sản nhà nước và lợi ích công cộng, không được xâm phạm, phá hoại, lãng phí tài sản công.', status: 'pending' },
        { id: 40, question: 'Thế nào là lý tưởng sống?', answer: 'Lý tưởng sống là mục tiêu cao đẹp mà con người phấn đấu để đạt được, là động lực thúc đẩy hành động, định hướng cuộc sống có ý nghĩa.', status: 'pending' },

        // Bộ 5 (41-50)
        { id: 41, question: 'Quyền tự do ngôn luận là gì?', answer: 'Công dân có quyền tự do phát biểu ý kiến, bày tỏ quan điểm của mình bằng lời nói, báo chí... theo quy định của pháp luật.', status: 'pending' },
        { id: 42, question: 'Thế nào là kiên trì?', answer: 'Kiên trì là quyết tâm làm đến cùng, không bỏ cuộc trước khó khăn, thất bại; tiếp tục cố gắng cho đến khi đạt được mục tiêu.', status: 'pending' },
        { id: 43, question: 'Ý nghĩa của việc giữ gìn di sản văn hóa?', answer: 'Giữ gìn di sản văn hóa giúp: bảo tồn giá trị lịch sử, bản sắc dân tộc; phát triển du lịch; giáo dục truyền thống cho thế hệ trẻ.', status: 'pending' },
        { id: 44, question: 'Thế nào là tự trọng?', answer: 'Tự trọng là biết coi trọng, giữ gìn phẩm giá, danh dự của bản thân; không làm điều xấu, điều sai trái; không để người khác xúc phạm mình.', status: 'pending' },
        { id: 45, question: 'Quyền bất khả xâm phạm về chỗ ở là gì?', answer: 'Không ai được tự ý xâm nhập, khám xét chỗ ở của người khác nếu không được sự đồng ý hoặc không có quyết định của cơ quan có thẩm quyền.', status: 'pending' },
        { id: 46, question: 'Thế nào là có tinh thần cầu tiến?', answer: 'Tinh thần cầu tiến là luôn muốn học hỏi, tiến bộ; không thỏa mãn với hiện tại; không ngừng phấn đấu để hoàn thiện bản thân.', status: 'pending' },
        { id: 47, question: 'Ý nghĩa của việc bình đẳng giới?', answer: 'Bình đẳng giới đảm bảo nam nữ có quyền và cơ hội như nhau trong học tập, lao động, gia đình và xã hội; xóa bỏ phân biệt đối xử về giới.', status: 'pending' },
        { id: 48, question: 'Thế nào là có lối sống lành mạnh?', answer: 'Lối sống lành mạnh gồm: ăn uống đủ chất, tập thể dục đều đặn, ngủ đủ giấc, không sử dụng chất kích thích, giữ tinh thần thoải mái.', status: 'pending' },
        { id: 49, question: 'Nghĩa vụ tôn trọng quy tắc giao thông là gì?', answer: 'Mọi người phải chấp hành luật giao thông, đi đúng làn đường, tuân thủ tín hiệu, không sử dụng điện thoại khi lái xe, đội mũ bảo hiểm.', status: 'pending' },
        { id: 50, question: 'Thế nào là có tinh thần phê bình và tự phê bình?', answer: 'Phê bình là góp ý thẳng thắn, chân thành để người khác tiến bộ. Tự phê bình là tự nhận ra khuyết điểm của mình để sửa chữa.', status: 'pending' }
    ],
    'ngu-van': [
        // Bộ 1 (1-10)
        { id: 1, question: 'Văn bản tự sự là gì?', answer: 'Văn bản tự sự là văn bản kể lại một chuỗi sự việc, có nhân vật, có cốt truyện, thường có mở đầu, diễn biến và kết thúc.', status: 'pending' },
        { id: 2, question: 'Thế nào là từ đồng nghĩa?', answer: 'Từ đồng nghĩa là những từ có nghĩa giống nhau hoặc gần giống nhau. Ví dụ: chết - mất - qua đời; đẹp - xinh - xinh đẹp.', status: 'pending' },
        { id: 3, question: 'Thế nào là từ trái nghĩa?', answer: 'Từ trái nghĩa là những từ có nghĩa đối lập, trái ngược nhau. Ví dụ: cao - thấp, đen - trắng, vui - buồn, nóng - lạnh.', status: 'pending' },
        { id: 4, question: 'Tác phẩm "Bài học đường đời đầu tiên" của ai?', answer: 'Tác phẩm của Tô Hoài, trích từ "Dế Mèn phiêu lưu ký". Nội dung: Dế Mèn kiêu căng đã gây ra cái chết cho Dế Choắt, từ đó rút ra bài học về sự khiêm tốn.', status: 'pending' },
        { id: 5, question: 'Phép nhân hóa là gì?', answer: 'Nhân hóa là biện pháp tu từ dùng từ ngữ chỉ người để gọi, tả đồ vật, cây cối, con vật... làm cho chúng trở nên sống động, gần gũi.', status: 'pending' },
        { id: 6, question: 'Phép so sánh là gì?', answer: 'So sánh là đối chiếu sự vật này với sự vật khác có nét tương đồng để làm nổi bật đặc điểm của đối tượng. Ví dụ: "Công cha như núi Thái Sơn".', status: 'pending' },
        { id: 7, question: 'Cấu trúc của câu đơn gồm những thành phần nào?', answer: 'Câu đơn gồm hai thành phần chính: Chủ ngữ (trả lời "Ai?", "Cái gì?") và Vị ngữ (trả lời "Làm gì?", "Như thế nào?", "Là gì?").', status: 'pending' },
        { id: 8, question: 'Thể loại truyện ngắn có đặc điểm gì?', answer: 'Truyện ngắn: dung lượng ngắn, ít nhân vật, tập trung vào một tình huống hoặc một lát cắt cuộc sống, ngôn ngữ cô đọng, hàm súc.', status: 'pending' },
        { id: 9, question: 'Ca dao là gì?', answer: 'Ca dao là thể loại văn học dân gian, là lời thơ dân gian thường được hát lên, diễn tả tình cảm, tâm tư của con người về cuộc sống, tình yêu, quê hương.', status: 'pending' },
        { id: 10, question: 'Văn bản nghị luận có mục đích gì?', answer: 'Văn bản nghị luận nhằm trình bày ý kiến, quan điểm về một vấn đề để thuyết phục người đọc/nghe. Gồm: luận điểm, luận cứ và lập luận.', status: 'pending' },

        // Bộ 2 (11-20)
        { id: 11, question: 'Phép ẩn dụ là gì?', answer: 'Ẩn dụ là gọi tên sự vật này bằng tên sự vật khác có nét tương đồng. Ví dụ: "Thuyền về có nhớ bến chăng" (thuyền - người đi, bến - người ở lại).', status: 'pending' },
        { id: 12, question: 'Phép hoán dụ là gì?', answer: 'Hoán dụ là gọi tên sự vật bằng tên sự vật khác có quan hệ gần gũi. Ví dụ: "Áo nâu cùng với áo xanh" (áo nâu - nông dân, áo xanh - công nhân).', status: 'pending' },
        { id: 13, question: 'Thế nào là từ ghép?', answer: 'Từ ghép là từ được tạo bởi hai hoặc nhiều tiếng có nghĩa ghép lại. Ví dụ: hoa quả, sách vở, áo quần, đất nước.', status: 'pending' },
        { id: 14, question: 'Thế nào là từ láy?', answer: 'Từ láy là từ được tạo bởi các tiếng có sự lặp lại về âm (phụ âm đầu, vần hoặc cả hai). Ví dụ: long lanh, xinh xắn, lấp lánh, đo đỏ.', status: 'pending' },
        { id: 15, question: 'Tục ngữ là gì?', answer: 'Tục ngữ là câu nói ngắn gọn, có vần, đúc kết kinh nghiệm sống của nhân dân. Ví dụ: "Có công mài sắt, có ngày nên kim".', status: 'pending' },
        { id: 16, question: 'Thành ngữ là gì?', answer: 'Thành ngữ là cụm từ cố định, có ý nghĩa hoàn chỉnh, thường mang nghĩa bóng. Ví dụ: "chân cứng đá mềm", "nước mắt cá sấu".', status: 'pending' },
        { id: 17, question: 'Văn bản miêu tả là gì?', answer: 'Văn bản miêu tả dùng ngôn ngữ để tái hiện đặc điểm của sự vật, hiện tượng, giúp người đọc hình dung được đối tượng như đang nhìn thấy.', status: 'pending' },
        { id: 18, question: 'Phép điệp ngữ là gì?', answer: 'Điệp ngữ là lặp lại từ ngữ để nhấn mạnh, tạo ấn tượng, gây xúc động. Ví dụ: "Đoàn kết, đoàn kết, đại đoàn kết".', status: 'pending' },
        { id: 19, question: 'Phép liệt kê là gì?', answer: 'Liệt kê là sắp xếp hàng loạt từ ngữ cùng loại để diễn tả đầy đủ, sâu sắc hơn. Ví dụ: "Tre, nứa, trúc, mai, vầu... đều là họ tre".', status: 'pending' },
        { id: 20, question: 'Truyện cổ tích là gì?', answer: 'Truyện cổ tích là loại truyện dân gian kể về các nhân vật bất hạnh, có yếu tố kỳ ảo, kết thúc thường có hậu, thể hiện ước mơ công bằng của nhân dân.', status: 'pending' },

        // Bộ 3 (21-30)
        { id: 21, question: 'Truyền thuyết là gì?', answer: 'Truyền thuyết là truyện dân gian kể về nhân vật, sự kiện lịch sử, được thêm yếu tố kỳ ảo, thể hiện thái độ đánh giá của nhân dân.', status: 'pending' },
        { id: 22, question: 'Thần thoại là gì?', answer: 'Thần thoại là truyện dân gian kể về các vị thần, giải thích nguồn gốc vũ trụ, tự nhiên và con người trong thời kỳ nguyên thủy.', status: 'pending' },
        { id: 23, question: 'Phép nói quá là gì?', answer: 'Nói quá (phóng đại) là biện pháp tu từ phóng đại mức độ, quy mô sự vật để nhấn mạnh, gây ấn tượng. Ví dụ: "Nghìn năm ai biết", "chờ đến mòn mắt".', status: 'pending' },
        { id: 24, question: 'Phép nói giảm, nói tránh là gì?', answer: 'Nói giảm, nói tránh là dùng cách diễn đạt nhẹ nhàng, tế nhị hơn để tránh gây đau buồn, thô tục. Ví dụ: "mất" thay vì "chết", "đi bước nữa" thay vì "lấy vợ/chồng mới".', status: 'pending' },
        { id: 25, question: 'Thể thơ lục bát có đặc điểm gì?', answer: 'Lục bát: câu 6 chữ xen câu 8 chữ, tiếng 6 của câu lục vần với tiếng 6 của câu bát, tiếng 8 của câu bát vần với tiếng 6 của câu lục tiếp theo.', status: 'pending' },
        { id: 26, question: 'Tác giả "Truyện Kiều" là ai?', answer: 'Tác giả Truyện Kiều là Nguyễn Du (1765-1820), danh nhân văn hóa thế giới. Truyện Kiều là kiệt tác văn học, viết bằng thể lục bát.', status: 'pending' },
        { id: 27, question: 'Câu ghép là gì?', answer: 'Câu ghép là câu có từ hai kết cấu chủ-vị trở lên, không bao chứa nhau, có thể nối bằng quan hệ từ hoặc không dùng quan hệ từ.', status: 'pending' },
        { id: 28, question: 'Trạng ngữ là gì?', answer: 'Trạng ngữ là thành phần phụ của câu, bổ sung ý nghĩa về thời gian, nơi chốn, nguyên nhân, mục đích, cách thức cho nội dung câu.', status: 'pending' },
        { id: 29, question: 'Nghĩa gốc và nghĩa chuyển là gì?', answer: 'Nghĩa gốc là nghĩa ban đầu của từ. Nghĩa chuyển là nghĩa được hình thành trên cơ sở nghĩa gốc. Ví dụ: "chân" (chân người - nghĩa gốc, chân bàn - nghĩa chuyển).', status: 'pending' },
        { id: 30, question: 'Văn bản thông tin là gì?', answer: 'Văn bản thông tin cung cấp thông tin, tri thức về đối tượng (sự vật, sự việc, hiện tượng). Đặc điểm: khách quan, chính xác, rõ ràng.', status: 'pending' },

        // Bộ 4 (31-40)
        { id: 31, question: 'Tác giả "Lão Hạc" là ai?', answer: 'Tác giả "Lão Hạc" là Nam Cao (1915-1951), nhà văn hiện thực phê phán xuất sắc, tác phẩm thể hiện số phận bi kịch của người nông dân trước Cách mạng.', status: 'pending' },
        { id: 32, question: 'Phép chêm xen là gì?', answer: 'Chêm xen là thêm một thành phần ngữ pháp (thường đặt trong dấu ngoặc, gạch ngang) để bổ sung, giải thích thêm thông tin cho câu văn.', status: 'pending' },
        { id: 33, question: 'Đoạn văn là gì?', answer: 'Đoạn văn là đơn vị của văn bản, gồm nhiều câu liên kết với nhau, phát triển một ý, thường bắt đầu bằng chữ viết hoa, kết thúc bằng dấu chấm xuống dòng.', status: 'pending' },
        { id: 34, question: 'Câu chủ đề là gì?', answer: 'Câu chủ đề (câu chốt) là câu nêu ý chính của đoạn văn, có thể đứng đầu, cuối hoặc giữa đoạn. Các câu khác triển khai, làm rõ ý của câu chủ đề.', status: 'pending' },
        { id: 35, question: 'Phong cách ngôn ngữ sinh hoạt là gì?', answer: 'Phong cách ngôn ngữ sinh hoạt sử dụng trong giao tiếp hàng ngày, mang tính tự nhiên, thoải mái, thường dùng khẩu ngữ, từ địa phương.', status: 'pending' },
        { id: 36, question: 'Tác giả "Chí Phèo" là ai?', answer: 'Tác giả "Chí Phèo" là Nam Cao, tác phẩm viết năm 1941, phản ánh bi kịch bị tha hóa của người nông dân và khát vọng được làm người lương thiện.', status: 'pending' },
        { id: 37, question: 'Phép đối là gì?', answer: 'Phép đối là đặt các thành phần ngôn ngữ song song, cân xứng về số tiếng, từ loại, cấu trúc, tạo sự hài hòa, cân đối. Ví dụ: "Thuận vợ thuận chồng, tát bể Đông cũng cạn".', status: 'pending' },
        { id: 38, question: 'Ngôi kể thứ nhất là gì?', answer: 'Ngôi kể thứ nhất: người kể xưng "tôi", là nhân vật trong truyện, kể lại những gì mình chứng kiến hoặc trải qua. Tạo sự gần gũi, chân thực.', status: 'pending' },
        { id: 39, question: 'Ngôi kể thứ ba là gì?', answer: 'Ngôi kể thứ ba: người kể giấu mình, gọi nhân vật bằng tên hoặc "hắn", "nó"... Có thể kể về nhiều nhân vật, nhiều sự việc cùng lúc.', status: 'pending' },
        { id: 40, question: 'Văn bản biểu cảm là gì?', answer: 'Văn bản biểu cảm bộc lộ tình cảm, cảm xúc của người viết về con người, cảnh vật, sự việc. Ngôn ngữ giàu hình ảnh, cảm xúc chân thành.', status: 'pending' },

        // Bộ 5 (41-50)
        { id: 41, question: 'Tác giả "Tắt đèn" là ai?', answer: 'Tác giả "Tắt đèn" là Ngô Tất Tố (1893-1954), nhà văn hiện thực phê phán. Tác phẩm phản ánh nỗi thống khổ của người nông dân dưới chế độ thực dân phong kiến.', status: 'pending' },
        { id: 42, question: 'Phép câu hỏi tu từ là gì?', answer: 'Câu hỏi tu từ là câu hỏi không cần trả lời, dùng để khẳng định, phủ định, bộc lộ cảm xúc. Ví dụ: "Ai bảo mùa thu buồn?"', status: 'pending' },
        { id: 43, question: 'Nghị luận văn học là gì?', answer: 'Nghị luận văn học là trình bày ý kiến, đánh giá về tác phẩm văn học (nội dung, nghệ thuật, nhân vật, giá trị...) bằng lập luận chặt chẽ, dẫn chứng cụ thể.', status: 'pending' },
        { id: 44, question: 'Nghị luận xã hội là gì?', answer: 'Nghị luận xã hội bàn luận về các vấn đề đời sống: tư tưởng đạo lý, hiện tượng xã hội, để thuyết phục người đọc về một quan điểm, nhận thức.', status: 'pending' },
        { id: 45, question: 'Tác giả "Số đỏ" là ai?', answer: 'Tác giả "Số đỏ" là Vũ Trọng Phụng (1912-1939), nhà văn hiện thực phê phán. Tác phẩm châm biếm xã hội thành thị Việt Nam những năm 1930.', status: 'pending' },
        { id: 46, question: 'Phép nhân xưng là gì?', answer: 'Nhân xưng là từ dùng để chỉ người trong giao tiếp (đại từ nhân xưng): tôi, tao, mình, chúng tôi (ngôi 1); bạn, anh, chị, các bạn (ngôi 2); họ, hắn, nó (ngôi 3).', status: 'pending' },
        { id: 47, question: 'Liên kết trong văn bản là gì?', answer: 'Liên kết là mối quan hệ gắn bó giữa các câu, đoạn trong văn bản, tạo sự mạch lạc, thống nhất. Gồm liên kết nội dung và liên kết hình thức.', status: 'pending' },
        { id: 48, question: 'Tác giả "Vợ chồng A Phủ" là ai?', answer: 'Tác giả "Vợ chồng A Phủ" là Tô Hoài, viết năm 1952. Tác phẩm viết về cuộc sống của người dân tộc thiểu số vùng Tây Bắc dưới ách áp bức phong kiến.', status: 'pending' },
        { id: 49, question: 'Phép tương phản là gì?', answer: 'Tương phản là đặt cạnh nhau những sự vật, hiện tượng có đặc điểm đối lập để làm nổi bật cả hai hoặc một trong hai đối tượng.', status: 'pending' },
        { id: 50, question: 'Văn bản hành chính là gì?', answer: 'Văn bản hành chính dùng trong cơ quan, tổ chức để truyền đạt thông tin, yêu cầu. Đặc điểm: khuôn mẫu, ngắn gọn, chính xác. Ví dụ: đơn, biên bản, báo cáo.', status: 'pending' }
    ]
};

// ==================== HÀM HELPER CHO FLASHCARD ====================

/**
 * Lấy số lượng thẻ theo môn học
 * @param {string} subjectId - ID môn học
 * @returns {number} - Số lượng thẻ
 */
function getFlashcardCount(subjectId) {
    return flashcardsData[subjectId] ? flashcardsData[subjectId].length : 0;
}

/**
 * Lấy số lượng bộ theo môn học
 * @param {string} subjectId - ID môn học
 * @returns {number} - Số lượng bộ
 */
function getSetCount(subjectId) {
    const total = getFlashcardCount(subjectId);
    return Math.ceil(total / CARDS_PER_SET);
}

/**
 * Lấy thẻ flashcard theo môn học và bộ từ localStorage hoặc dữ liệu mặc định
 * @param {string} subjectId - ID môn học
 * @param {number} setNumber - Số bộ (1-5)
 * @returns {Array} - Mảng các thẻ flashcard
 */
function getFlashcards(subjectId, setNumber = null) {
    // Lấy tất cả thẻ của môn học
    const allCards = flashcardsData[subjectId] ? [...flashcardsData[subjectId]] : [];

    // Nếu không chỉ định bộ, trả về tất cả
    if (setNumber === null) {
        // Thử lấy trạng thái từ localStorage
        const saved = localStorage.getItem(`flashcards_${subjectId}`);
        if (saved) {
            return JSON.parse(saved);
        }
        return allCards;
    }

    // Lấy thẻ theo bộ (setNumber từ 1-5)
    const startIndex = (setNumber - 1) * CARDS_PER_SET;
    const endIndex = startIndex + CARDS_PER_SET;
    const setCards = allCards.slice(startIndex, endIndex);

    // Thử lấy trạng thái từ localStorage
    const savedKey = `flashcards_${subjectId}_set${setNumber}`;
    const saved = localStorage.getItem(savedKey);
    if (saved) {
        const savedCards = JSON.parse(saved);
        // Merge trạng thái đã lưu với dữ liệu gốc
        return setCards.map(card => {
            const savedCard = savedCards.find(s => s.id === card.id);
            return savedCard ? { ...card, status: savedCard.status } : card;
        });
    }

    return setCards;
}

/**
 * Lưu trạng thái flashcard vào localStorage
 * @param {string} subjectId - ID môn học
 * @param {number} setNumber - Số bộ (1-5)
 * @param {Array} cards - Mảng các thẻ flashcard
 */
function saveFlashcards(subjectId, setNumber, cards) {
    const key = setNumber ? `flashcards_${subjectId}_set${setNumber}` : `flashcards_${subjectId}`;
    localStorage.setItem(key, JSON.stringify(cards));
    console.log(`💾 Đã lưu ${key}:`, cards.filter(c => c.status !== 'pending').length, 'thẻ đã học');
}

/**
 * Reset trạng thái flashcard về mặc định
 * @param {string} subjectId - ID môn học
 * @param {number} setNumber - Số bộ (1-5), null để reset tất cả
 */
function resetFlashcards(subjectId, setNumber = null) {
    if (setNumber) {
        localStorage.removeItem(`flashcards_${subjectId}_set${setNumber}`);
    } else {
        // Reset tất cả các bộ
        for (let i = 1; i <= SETS_PER_SUBJECT; i++) {
            localStorage.removeItem(`flashcards_${subjectId}_set${i}`);
        }
        localStorage.removeItem(`flashcards_${subjectId}`);
    }
}

/**
 * Lấy tiến độ học của một bộ
 * @param {string} subjectId - ID môn học
 * @param {number} setNumber - Số bộ (1-5)
 * @returns {object} - {total, mastered, review, pending}
 */
function getSetProgress(subjectId, setNumber) {
    const cards = getFlashcards(subjectId, setNumber);
    return {
        total: cards.length,
        mastered: cards.filter(c => c.status === 'mastered').length,
        review: cards.filter(c => c.status === 'review').length,
        pending: cards.filter(c => c.status === 'pending').length
    };
}
