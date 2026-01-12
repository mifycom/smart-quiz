/* ============================================
   SMART QUIZ - DỮ LIỆU FLASHCARD
   Ngân hàng thẻ ghi nhớ cho học sinh lớp 7
   ============================================ */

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
        { id: 11, question: 'Cuộc khởi nghĩa Hai Bà Trưng diễn ra năm nào?', answer: 'Cuộc khởi nghĩa Hai Bà Trưng diễn ra năm 40, do Trưng Trắc và Trưng Nhị lãnh đạo, đánh đuổi quân Đông Hán, giành độc lập trong 3 năm.', status: 'pending' },
        { id: 12, question: 'Chiến thắng Bạch Đằng năm 938 do ai lãnh đạo?', answer: 'Chiến thắng Bạch Đằng năm 938 do Ngô Quyền lãnh đạo, đánh tan quân Nam Hán, kết thúc hơn 1000 năm Bắc thuộc, mở ra thời kỳ độc lập lâu dài.', status: 'pending' },
        { id: 13, question: 'Đỉnh núi cao nhất Việt Nam là gì?', answer: 'Đỉnh Phan-xi-păng (Fansipan) cao 3.143m, thuộc dãy Hoàng Liên Sơn, tỉnh Lào Cai, được gọi là "Nóc nhà Đông Dương".', status: 'pending' },
        { id: 14, question: 'Vịnh Hạ Long thuộc tỉnh nào?', answer: 'Vịnh Hạ Long thuộc tỉnh Quảng Ninh, được UNESCO công nhận là Di sản Thiên nhiên Thế giới năm 1994 (lần 1) và 2000 (lần 2).', status: 'pending' },
        { id: 15, question: 'Việt Nam có đường biên giới trên bộ với những nước nào?', answer: 'Việt Nam có đường biên giới trên bộ với 3 nước: Trung Quốc (phía Bắc), Lào và Campuchia (phía Tây).', status: 'pending' },
        { id: 16, question: 'Thời kỳ Bắc thuộc kéo dài bao lâu?', answer: 'Thời kỳ Bắc thuộc kéo dài hơn 1000 năm (từ năm 179 TCN đến năm 938), khi nước ta bị các triều đại phong kiến phương Bắc đô hộ.', status: 'pending' },
        { id: 17, question: 'Đồng bằng sông Cửu Long có đặc điểm gì?', answer: 'Đồng bằng sông Cửu Long là đồng bằng lớn nhất Việt Nam, diện tích khoảng 40.000 km², được bồi đắp bởi phù sa sông Mê Kông, là vựa lúa lớn nhất cả nước.', status: 'pending' },
        { id: 18, question: 'Lý Thường Kiệt nổi tiếng với chiến công gì?', answer: 'Lý Thường Kiệt nổi tiếng với chiến thắng chống quân Tống trên sông Như Nguyệt (1077) và bài thơ "Nam quốc sơn hà" - được coi là bản Tuyên ngôn độc lập đầu tiên.', status: 'pending' },
        { id: 19, question: 'ASEAN được thành lập năm nào?', answer: 'ASEAN (Hiệp hội các quốc gia Đông Nam Á) được thành lập ngày 8/8/1967. Việt Nam gia nhập ASEAN ngày 28/7/1995.', status: 'pending' },
        { id: 20, question: 'Cố đô Huế được UNESCO công nhận năm nào?', answer: 'Cố đô Huế được UNESCO công nhận là Di sản Văn hóa Thế giới năm 1993, là di sản đầu tiên của Việt Nam được công nhận.', status: 'pending' }
    ],
    'khtn': [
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
        { id: 11, question: 'Đơn vị đo cường độ dòng điện là gì?', answer: 'Đơn vị đo cường độ dòng điện là Ampe (A), ký hiệu I. Dụng cụ đo là ampe kế, mắc nối tiếp vào mạch điện.', status: 'pending' },
        { id: 12, question: 'Công thức hóa học của nước là gì?', answer: 'Công thức hóa học của nước là H₂O, nghĩa là 1 phân tử nước gồm 2 nguyên tử Hydro liên kết với 1 nguyên tử Oxy.', status: 'pending' },
        { id: 13, question: 'Khí nào chiếm tỉ lệ cao nhất trong không khí?', answer: 'Khí Nitơ (N₂) chiếm khoảng 78% thể tích không khí. Khí Oxy (O₂) chiếm khoảng 21%, còn lại là CO₂, hơi nước và các khí khác.', status: 'pending' },
        { id: 14, question: 'pH = 7 biểu thị môi trường gì?', answer: 'pH = 7 biểu thị môi trường trung tính. pH < 7 là môi trường axit. pH > 7 là môi trường bazơ (kiềm).', status: 'pending' },
        { id: 15, question: 'Ánh sáng truyền trong chân không với vận tốc bao nhiêu?', answer: 'Ánh sáng truyền trong chân không với vận tốc khoảng 300.000 km/s, đây là vận tốc lớn nhất trong tự nhiên.', status: 'pending' },
        { id: 16, question: 'Định luật bảo toàn khối lượng phát biểu như thế nào?', answer: 'Trong một phản ứng hóa học, tổng khối lượng các chất tham gia phản ứng bằng tổng khối lượng các sản phẩm tạo thành.', status: 'pending' },
        { id: 17, question: 'Hiện tượng cầu vồng xảy ra do đâu?', answer: 'Cầu vồng xảy ra do ánh sáng trắng mặt trời bị khúc xạ và tán sắc khi đi qua các giọt nước mưa, phân tách thành 7 màu.', status: 'pending' },
        { id: 18, question: 'Vitamin D được tổng hợp như thế nào?', answer: 'Vitamin D được tổng hợp khi da tiếp xúc với ánh nắng mặt trời (tia UV). Vitamin D giúp hấp thu canxi, quan trọng cho xương và răng.', status: 'pending' },
        { id: 19, question: 'Đơn vị đo điện trở là gì?', answer: 'Đơn vị đo điện trở là Ôm (Ω), ký hiệu R. Điện trở đặc trưng cho khả năng cản trở dòng điện của vật dẫn.', status: 'pending' },
        { id: 20, question: 'Nguyên tố Oxy có số hiệu nguyên tử là bao nhiêu?', answer: 'Nguyên tố Oxy có số hiệu nguyên tử là 8, nghĩa là có 8 proton trong hạt nhân và 8 electron ở lớp vỏ.', status: 'pending' }
    ],
    'gdcd': [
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
        { id: 11, question: 'Thế nào là tự tin?', answer: 'Tự tin là tin tưởng vào khả năng của bản thân, chủ động trong mọi việc, dám nghĩ dám làm, không hoang mang lo lắng trước khó khăn.', status: 'pending' },
        { id: 12, question: 'Khoan dung là gì?', answer: 'Khoan dung là rộng lòng tha thứ cho người khác khi họ biết hối lỗi, không chấp nhặt, định kiến, biết thông cảm và tạo điều kiện cho người khác sửa chữa.', status: 'pending' },
        { id: 13, question: 'Tại sao phải tôn trọng người khác?', answer: 'Tôn trọng người khác giúp: xây dựng mối quan hệ tốt đẹp, được người khác tôn trọng lại, tạo môi trường sống hòa thuận, thể hiện người có văn hóa.', status: 'pending' },
        { id: 14, question: 'Thế nào là sống có trách nhiệm?', answer: 'Sống có trách nhiệm là làm tròn bổn phận, nghĩa vụ của mình; dám chịu trách nhiệm về hành động của bản thân; không đổ lỗi cho người khác.', status: 'pending' },
        { id: 15, question: 'Quyền được bảo vệ, chăm sóc của trẻ em là gì?', answer: 'Trẻ em có quyền: được bảo vệ tính mạng, sức khỏe, nhân phẩm; được chăm sóc sức khỏe; được sống trong môi trường an toàn, lành mạnh.', status: 'pending' },
        { id: 16, question: 'Nghĩa vụ của công dân đối với Tổ quốc là gì?', answer: 'Công dân có nghĩa vụ: bảo vệ Tổ quốc, xây dựng quốc phòng toàn dân, thực hiện nghĩa vụ quân sự, tham gia bảo vệ an ninh, trật tự.', status: 'pending' },
        { id: 17, question: 'Thế nào là tự lập?', answer: 'Tự lập là tự làm lấy, tự lo liệu cuộc sống của mình bằng sức lao động của bản thân, không ỷ lại, phụ thuộc vào người khác.', status: 'pending' },
        { id: 18, question: 'Bạo lực học đường là gì?', answer: 'Bạo lực học đường là hành vi bắt nạt, đánh đập, xúc phạm, đe dọa, cô lập... giữa học sinh với nhau trong môi trường học đường.', status: 'pending' },
        { id: 19, question: 'Thế nào là sống giản dị?', answer: 'Sống giản dị là không cầu kỳ, xa hoa; ăn mặc, sinh hoạt phù hợp với điều kiện gia đình và xã hội; không khoe khoang, phô trương.', status: 'pending' },
        { id: 20, question: 'Quyền tự do tín ngưỡng, tôn giáo là gì?', answer: 'Công dân có quyền theo hoặc không theo một tín ngưỡng, tôn giáo nào; quyền thực hành các nghi lễ tôn giáo; Nhà nước bảo hộ các cơ sở thờ tự.', status: 'pending' }
    ],
    'ngu-van': [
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
        { id: 11, question: 'Phép ẩn dụ là gì?', answer: 'Ẩn dụ là gọi tên sự vật này bằng tên sự vật khác có nét tương đồng. Ví dụ: "Thuyền về có nhớ bến chăng" (thuyền - người đi, bến - người ở lại).', status: 'pending' },
        { id: 12, question: 'Phép hoán dụ là gì?', answer: 'Hoán dụ là gọi tên sự vật bằng tên sự vật khác có quan hệ gần gũi. Ví dụ: "Áo nâu cùng với áo xanh" (áo nâu - nông dân, áo xanh - công nhân).', status: 'pending' },
        { id: 13, question: 'Thế nào là từ ghép?', answer: 'Từ ghép là từ được tạo bởi hai hoặc nhiều tiếng có nghĩa ghép lại. Ví dụ: hoa quả, sách vở, áo quần, đất nước.', status: 'pending' },
        { id: 14, question: 'Thế nào là từ láy?', answer: 'Từ láy là từ được tạo bởi các tiếng có sự lặp lại về âm (phụ âm đầu, vần hoặc cả hai). Ví dụ: long lanh, xinh xắn, lấp lánh, đo đỏ.', status: 'pending' },
        { id: 15, question: 'Tục ngữ là gì?', answer: 'Tục ngữ là câu nói ngắn gọn, có vần, đúc kết kinh nghiệm sống của nhân dân. Ví dụ: "Có công mài sắt, có ngày nên kim".', status: 'pending' },
        { id: 16, question: 'Thành ngữ là gì?', answer: 'Thành ngữ là cụm từ cố định, có ý nghĩa hoàn chỉnh, thường mang nghĩa bóng. Ví dụ: "chân cứng đá mềm", "nước mắt cá sấu".', status: 'pending' },
        { id: 17, question: 'Văn bản miêu tả là gì?', answer: 'Văn bản miêu tả dùng ngôn ngữ để tái hiện đặc điểm của sự vật, hiện tượng, giúp người đọc hình dung được đối tượng như đang nhìn thấy.', status: 'pending' },
        { id: 18, question: 'Phép điệp ngữ là gì?', answer: 'Điệp ngữ là lặp lại từ ngữ để nhấn mạnh, tạo ấn tượng, gây xúc động. Ví dụ: "Đoàn kết, đoàn kết, đại đoàn kết".', status: 'pending' },
        { id: 19, question: 'Phép liệt kê là gì?', answer: 'Liệt kê là sắp xếp hàng loạt từ ngữ cùng loại để diễn tả đầy đủ, sâu sắc hơn. Ví dụ: "Tre, nứa, trúc, mai, vầu... đều là họ tre".', status: 'pending' },
        { id: 20, question: 'Truyện cổ tích là gì?', answer: 'Truyện cổ tích là loại truyện dân gian kể về các nhân vật bất hạnh, có yếu tố kỳ ảo, kết thúc thường có hậu, thể hiện ước mơ công bằng của nhân dân.', status: 'pending' }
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
 * Lấy thẻ flashcard theo môn học từ localStorage hoặc dữ liệu mặc định
 * @param {string} subjectId - ID môn học
 * @returns {Array} - Mảng các thẻ flashcard
 */
function getFlashcards(subjectId) {
    // Thử lấy từ localStorage trước
    const saved = localStorage.getItem(`flashcards_${subjectId}`);
    if (saved) {
        return JSON.parse(saved);
    }
    // Nếu không có, trả về dữ liệu mặc định
    return flashcardsData[subjectId] ? [...flashcardsData[subjectId]] : [];
}

/**
 * Lưu trạng thái flashcard vào localStorage
 * @param {string} subjectId - ID môn học
 * @param {Array} cards - Mảng các thẻ flashcard
 */
function saveFlashcards(subjectId, cards) {
    localStorage.setItem(`flashcards_${subjectId}`, JSON.stringify(cards));
}

/**
 * Reset trạng thái flashcard về mặc định
 * @param {string} subjectId - ID môn học
 */
function resetFlashcards(subjectId) {
    localStorage.removeItem(`flashcards_${subjectId}`);
}
