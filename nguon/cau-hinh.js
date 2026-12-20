/* ================= PHẦN BẠN CÓ THỂ SỬA =================
   Lộ trình gợi ý. Mỗi bước: [biểu tượng, tên, một dòng mô tả ngắn, link khóa học]. Điền link vào ô cuối thì nút "Xem khóa học" tự hiện.
   NEN, TIEN dùng chung cho mọi chứng chỉ. Mỗi chứng chỉ có "thi" (từ B1 lên B2) và "cao" (từ B2 lên C1). */
const NEN=["🌱","Khóa miễn phí A0 → A2","Câu chào, các thì cơ bản, từ dùng hằng ngày",""];
const TIEN=["🧱","Khóa tiền luyện thi A2 → B1","Chắc ngữ pháp, từ vựng rồi mới luyện đề",""];
const LOTRINH={
 CEFR:{thi:["🚀","Lên bậc B2","Đọc nghe nhiều hơn, tập nói ra ý của mình",""],cao:["🧗","Chạm bậc C1","Dùng tiếng Anh linh hoạt khi học và làm",""],dich:["","","","B2","C1","C1"]},
 IELTS:{thi:["🎯","Luyện thi IELTS","Quen dạng bài, nhắm 5.5 – 6.5",""],cao:["🧗","IELTS nâng cao","Luyện đề thật, nhờ chấm kỹ Viết và Nói",""],dich:["","","","6.5","7.0+","7.0+"]},
 TOEIC:{thi:["🎯","Luyện thi TOEIC","Nghe và Đọc theo từng phần, nhắm 785",""],cao:["🧗","TOEIC nâng cao","Đọc nhanh hơn, bớt sai vì vội",""],dich:["","","","785+","945+","945+"]},
 APTIS:{thi:["🎯","Luyện thi APTIS","Ngữ pháp, từ vựng và đủ 4 kỹ năng",""],cao:["🧗","APTIS nâng cao","Nói và Viết gãy gọn, đúng giờ",""],dich:["","","","B2","C","C"]},
 VSTEP:{thi:["🎯","Luyện thi VSTEP","Đủ 4 kỹ năng, nhắm bậc 4",""],cao:["🧗","VSTEP nâng cao","Luyện Viết, Nói theo đề, nhắm 8.5",""],dich:["","","","Bậc 4","Bậc 5","Bậc 5"]}
};
/* Số giờ học, tính từ lúc chưa biết gì, để chạm tới đầu bậc A0, A1, A2, B1, B2, C1. Gồm giờ trên lớp và bài tập được giao.
   Nguồn: Cambridge English, "Guided learning hours" (A1 90-100, A2 180-200, B1 350-400, B2 500-600, C1 700-800 giờ), lấy số ở giữa. Muốn dùng số theo kinh nghiệm dạy thì sửa ở đây; để [] thì ẩn số giờ. */
const GIOHOC=[0,95,190,375,550,750];
/* Các nấc trên lộ trình: [vị trí, tên nấc]. Vị trí 3 là vừa chạm B1, 3.5 là giữa B1, 4 là vừa chạm B2. */
const MOCDO={
 CEFR:[[1,"A1"],[2,"A2"],[2.5,"A2+"],[3,"B1"],[3.5,"B1+"],[4,"B2"],[4.5,"B2+"],[5,"C1"]],
 IELTS:[[1,"2.0"],[2,"3.0"],[2.5,"3.5"],[3,"4.0"],[3.67,"5.0"],[4,"5.5"],[4.67,"6.5"],[5,"7.0"]],
 TOEIC:[[1,"120"],[2,"225"],[2.5,"400"],[3,"550"],[3.5,"670"],[4,"785"],[4.5,"865"],[5,"945"]],
 APTIS:[[1,"A1"],[2,"A2"],[2.5,"A2 vững"],[3,"B1"],[3.5,"B1 vững"],[4,"B2"],[4.5,"B2 vững"],[5,"C"]],
 VSTEP:[[1,"bậc 1"],[2,"bậc 2"],[2.5,"bậc 2 vững"],[3,"bậc 3"],[3.5,"5.0 điểm"],[4,"bậc 4"],[4.5,"7.0 điểm"],[5,"bậc 5"]]
};
/* Mỗi nấc cần gì. g ngữ pháp, v từ vựng, l nghe, r đọc, n nói, w viết, x: dấu hiệu đã sẵn sàng lên nấc. Chủ điểm ngữ pháp theo bậc đang dùng trong ngân hàng câu hỏi. THẦY DUYỆT VÀ SỬA CHỮ Ở ĐÂY. */
const CANHOC={
 1:{g:"To be, hiện tại đơn, can, số nhiều, a và an",v:"Gia đình, đồ ăn, giờ giấc, nghề nghiệp",l:"Nghe tên, số, giờ, giá tiền khi nói chậm",r:"Đọc biển báo, thực đơn, tin nhắn một hai câu",n:"Tự giới thiệu, hỏi đáp về bản thân",w:"Viết 3 đến 5 câu về mình",x:"tự giới thiệu được 1 phút mà không nhìn giấy"},
 2:{g:"Quá khứ đơn, so sánh, be going to, câu điều kiện loại 1",v:"Mua sắm, đi lại, sức khỏe, thời tiết",l:"Nghe chỉ đường, hẹn giờ, thông báo ngắn",r:"Đọc email ngắn, quảng cáo, quy định",n:"Kể một ngày, một chuyến đi bằng câu ngắn",w:"Viết tin nhắn, email 4 đến 5 câu",x:"kể được cuối tuần trước trong 1 phút, đúng thì quá khứ"},
 2.5:{g:"Hiện tại hoàn thành, câu bị động, mệnh đề quan hệ",v:"Cụm động từ hay gặp, kết hợp từ với make, do, have",l:"Nghe hội thoại 1 phút, bắt được lý do và thay đổi",r:"Đọc bài khoảng 150 từ, tìm chi tiết",n:"Nói 1 phút về một chủ đề quen",w:"Viết một đoạn khoảng 80 từ",x:"nghe một đoạn 1 phút rồi kể lại được 3 ý"},
 3:{g:"Câu điều kiện loại 2, quá khứ hoàn thành, câu tường thuật, used to",v:"Công việc, tiền bạc, môi trường, tính cách",l:"Nghe tin nhắn thoại, hiểu ý kiến người nói",r:"Đọc bài báo ngắn, nắm ý chính",n:"Nêu ý kiến kèm lý do và ví dụ",w:"Viết thư hoặc đoạn văn khoảng 120 từ",x:"nói được 2 phút về chủ đề quen, ít dừng"},
 3.5:{g:"Câu nhiều mệnh đề, although và despite, chia thì đều tay",v:"Từ theo chủ đề xã hội, dạng từ, kết hợp từ",l:"Nghe được ý đã nói lại bằng từ khác",r:"Đọc bài dài, tìm thông tin được viết lại",n:"Nói 2 phút có mở, thân, kết",w:"Viết bài luận đủ 4 đoạn",x:"viết xong một bài luận 250 từ trong 40 phút"},
 4:{g:"Câu ước, should have, suy đoán về quá khứ, rút gọn mệnh đề quan hệ",v:"Động từ học thuật, miêu tả xu hướng và số liệu",l:"Nghe bài giảng ngắn, hiểu thái độ người nói",r:"Đọc bài có lập luận, đoán ý không nói thẳng",n:"Trả lời câu hỏi bất ngờ, bảo vệ ý kiến",w:"Viết luận có luận điểm, ví dụ, ý kiến trái chiều",x:"đọc một bài báo rồi tóm tắt được bằng 3 câu"},
 4.5:{g:"Đổi cấu trúc linh hoạt, viết câu dài mà không sai",v:"Từ gần nghĩa theo ngữ cảnh, cụm từ tự nhiên",l:"Nghe tốc độ thật, nhiều giọng khác nhau",r:"Đọc nhanh, chia thời gian cho từng bài",n:"Mở rộng ý, sửa trọng âm và âm cuối",w:"Dùng từ chính xác, sửa những lỗi hay lặp lại",x:"xem video 10 phút không phụ đề mà hiểu phần lớn"},
 5:{g:"Đảo ngữ, câu nhấn mạnh, cấu trúc nhượng bộ, thức giả định",v:"Sắc thái từ, thành ngữ, từ học thuật",l:"Nghe tranh luận, hiểu cả ý mỉa mai",r:"Đọc phê bình, nghiên cứu, hiểu hàm ý",n:"Nói trôi chảy, chọn cách nói hợp tình huống",w:"Lập luận chặt, giọng văn nhất quán",x:"trình bày và bảo vệ một quan điểm trong 5 phút"},
 6:{g:"Rà lại lỗi nhỏ còn sót khi nói và viết",v:"Mỗi tuần một chủ đề khó, ghi cả cụm, không ghi từ lẻ",l:"Nghe podcast dài, nhiều giọng",r:"Đọc sách, báo, bài nghiên cứu mỗi ngày",n:"Tranh luận, thuyết trình đều đặn",w:"Viết mỗi tuần một bài, nhờ người sửa",x:"dùng tiếng Anh để học thứ khác mà không thấy nặng"}
};
/* Đề thi của từng chứng chỉ: dòng đầu cho lúc còn xây nền (dưới B1), dòng hai cho lúc luyện đề. Số câu, số phút theo VSTEP của ĐHQGHN, Aptis ESOL của British Council, ielts.org, ETS. */
const DETHI={
 CEFR:["","Không cần luyện đề. Mỗi ngày nghe hoặc đọc một thứ mình thích"],
 IELTS:["Chưa cần luyện đề, chắc nền trước đã","Nghe 40 câu, Đọc 40 câu. Viết: Task 1 ít nhất 150 từ, Task 2 ít nhất 250 từ. Nói 3 phần"],
 TOEIC:["Chưa cần luyện đề, chắc nền trước đã","Nghe 100 câu trong 45 phút, Đọc 100 câu trong 75 phút"],
 APTIS:["Chưa cần luyện đề, chắc nền trước đã","Ngữ pháp và Từ vựng 50 câu trong 25 phút, rồi tới Nghe, Nói, Đọc, Viết"],
 VSTEP:["Chưa cần luyện đề, chắc nền trước đã","Nghe 35 câu trong 40 phút, Đọc 40 câu trong 60 phút, Viết 2 bài, Nói 3 phần"]
};
/* Cách ôn một chủ điểm còn sai: 3 bước cho mỗi kỹ năng. */
const CACHON={
 g:["Đọc lại mẹo và câu đúng ở trên","Đặt 5 câu về chuyện của chính mình","Nói to 5 câu đó, hôm sau nói lại"],
 v:["Chép cả cụm từ, đừng chép từ lẻ","Đặt một câu thật cho mỗi cụm","Che nghĩa, nhớ lại sau 1 ngày và 3 ngày"],
 l:["Nghe một đoạn ngắn 2 lần, chưa nhìn lời","Mở lời ra, gạch chỗ nghe sót","Nói đuổi theo tới khi kịp tốc độ"],
 r:["Đọc câu hỏi trước, gạch từ khóa","Tìm câu trong bài nói cùng ý bằng từ khác","Tự giải thích vì sao đáp án đó đúng"]
};
const GIOI=["💎","Giữ phong độ","Luyện đề thật mỗi tuần, sửa từng lỗi nhỏ",""];
const NUTLINK="Xem khóa học";
/* Nút mở thẳng Zalo của thầy: điền số điện thoại ("09...") hoặc link Zalo ("https://..."). Để trống thì nút này ẩn.
   Nút Gửi qua Zalo (bảng chia sẻ của điện thoại) không cần dòng này.
   Link mã QR dạng zaloapp.com/qr/p/... chỉ chạy trên điện thoại, nên máy tính tự ẩn nút. Đổi mã QR trong Zalo thì phải thay link ở đây. */
let ZALO="https://zaloapp.com/qr/p/i3e5k0rysjs7";
/* Link của bài test, dùng cho nút Chia sẻ và mã QR. */
const SITE_URL="/*URL*/";
/* Lời thách đấu gửi bạn bè: {ten}, {dung} (số câu đúng), {combo} tự điền. */
const LOIMOI="{ten} đúng {dung} câu, combo x{combo} ở bài test tiếng Anh của thầy Khánh. Bạn làm hơn được không? 🔥";
/* ================= HẾT PHẦN SỬA ================= */
