/* ================= PHẦN BẠN CÓ THỂ SỬA =================
   Lộ trình gợi ý. Mỗi bước: [biểu tượng, tên, một dòng mô tả ngắn, link khóa học]. Điền link vào ô cuối thì nút "Xem khóa học" tự hiện.
   NEN, TIEN dùng chung cho mọi chứng chỉ. Mỗi chứng chỉ có "thi" (từ B1 lên B2) và "cao" (từ B2 lên C1). */
const NEN=["🌱","Khóa miễn phí A0 → A2","Câu chào, thì cơ bản|Từ dùng hằng ngày",""];
const TIEN=["🧱","Khóa tiền luyện thi A2 → B1","Chắc ngữ pháp, từ vựng|Rồi mới luyện đề",""];
const LOTRINH={
 CEFR:{thi:["🚀","Lên bậc B2","Đọc, nghe nhiều hơn|Tập nói ra ý của mình",""],cao:["🧗","Chạm bậc C1","Dùng linh hoạt|Khi học và khi làm",""],dich:["","","","B2","C1","C1"]},
 IELTS:{thi:["🎯","Luyện thi IELTS","Quen dạng bài|Nhắm 5.5 – 6.5",""],cao:["🧗","IELTS nâng cao","Luyện đề thật|Nhờ chấm Writing, Speaking",""],dich:["","","","6.5","7.0+","7.0+"]},
 TOEIC:{thi:["🎯","Luyện thi TOEIC","Nghe, Đọc theo từng phần|Nhắm 785",""],cao:["🧗","TOEIC nâng cao","Đọc nhanh hơn|Bớt sai vì vội",""],dich:["","","","785+","945+","945+"]},
 APTIS:{thi:["🎯","Luyện thi APTIS","Ngữ pháp, từ vựng|Đủ 4 kỹ năng",""],cao:["🧗","APTIS nâng cao","Nói, Viết gãy gọn|Đúng giờ",""],dich:["","","","B2","C","C"]},
 VSTEP:{thi:["🎯","Luyện thi VSTEP","Đủ 4 kỹ năng|Nhắm bậc 4",""],cao:["🧗","VSTEP nâng cao","Luyện Viết, Nói theo đề|Nhắm 8.5",""],dich:["","","","Bậc 4","Bậc 5","Bậc 5"]}
};
/* Số giờ cho mỗi nấc, hiện là "90+ giờ". Thầy chọn con số ước chừng, không cần chính xác; 100 nghe nhiều quá (21/12). Cơ sở: Cambridge English ghi khoảng 200 giờ cho mỗi bậc CEFR từ A2 trở lên, mỗi nấc ở đây là nửa bậc. Để 0 thì ẩn. */
const GIONAC=90;
/* Các nấc trên lộ trình: [vị trí, tên nấc]. Vị trí 3 là vừa chạm B1, 3.5 là giữa B1, 4 là vừa chạm B2. */
const MOCDO={
 CEFR:[[1,"A1"],[2,"A2"],[2.5,"A2+"],[3,"B1"],[3.5,"B1+"],[4,"B2"],[4.5,"B2+"],[5,"C1"]],
 IELTS:[[1,"2.0"],[2,"3.0"],[2.5,"3.5"],[3,"4.0"],[3.67,"5.0"],[4,"5.5"],[4.67,"6.5"],[5,"7.0"]],
 TOEIC:[[1,"120"],[2,"225"],[2.5,"400"],[3,"550"],[3.5,"670"],[4,"785"],[4.5,"865"],[5,"945"]],
 APTIS:[[1,"A1"],[2,"A2"],[2.5,"A2 vững"],[3,"B1"],[3.5,"B1 vững"],[4,"B2"],[4.5,"B2 vững"],[5,"C"]],
 VSTEP:[[1,"bậc 1"],[2,"bậc 2"],[2.5,"bậc 2 vững"],[3,"bậc 3"],[3.5,"5.0 điểm"],[4,"bậc 4"],[4.5,"7.0 điểm"],[5,"bậc 5"]]
};
/* Mỗi nấc cần gì. g ngữ pháp, v từ vựng, l nghe, r đọc, n nói, w viết, x: dấu hiệu đã sẵn sàng lên nấc. Chủ điểm ngữ pháp theo bậc đang dùng trong ngân hàng câu hỏi. Dấu | tách từng gạch đầu dòng, mỗi dòng tối đa 28 chữ cái, KHÔNG viết câu dài (thầy dặn 22/12). THẦY DUYỆT VÀ SỬA CHỮ Ở ĐÂY. */
const CANHOC={
 1:{g:"To be, can|Hiện tại đơn|Số nhiều, a và an",v:"Gia đình, đồ ăn|Giờ giấc, nghề nghiệp",l:"Tên, số, giờ, giá tiền|Người nói chậm",r:"Biển báo, thực đơn|Tin nhắn 1 đến 2 câu",n:"Tự giới thiệu|Hỏi đáp về bản thân",w:"3 đến 5 câu về mình",x:"Tự giới thiệu 1 phút|Không nhìn giấy"},
 2:{g:"Quá khứ đơn|So sánh|Be going to|Câu điều kiện loại 1",v:"Mua sắm, đi lại|Sức khỏe, thời tiết",l:"Chỉ đường, hẹn giờ|Thông báo ngắn",r:"Email ngắn|Quảng cáo, quy định",n:"Kể một ngày|Kể một chuyến đi",w:"Tin nhắn|Email 4 đến 5 câu",x:"Kể cuối tuần trước 1 phút|Đúng thì quá khứ"},
 2.5:{g:"Hiện tại hoàn thành|Câu bị động|Mệnh đề quan hệ",v:"Cụm động từ hay gặp|Kết hợp từ: make, do, have",l:"Hội thoại 1 phút|Bắt lý do và thay đổi",r:"Bài khoảng 150 từ|Tìm chi tiết",n:"Nói 1 phút|Chủ đề quen",w:"Đoạn khoảng 80 từ",x:"Nghe một đoạn 1 phút|Kể lại được 3 ý"},
 3:{g:"Câu điều kiện loại 2|Quá khứ hoàn thành|Câu tường thuật|Used to",v:"Công việc, tiền bạc|Môi trường, tính cách",l:"Tin nhắn thoại|Hiểu ý kiến người nói",r:"Bài báo ngắn|Nắm ý chính",n:"Nêu ý kiến|Kèm lý do, ví dụ",w:"Thư hoặc đoạn văn|Khoảng 120 từ",x:"Nói 2 phút, chủ đề quen|Ít dừng"},
 3.5:{g:"Câu nhiều mệnh đề|Although, despite|Chia thì đều tay",v:"Chủ đề xã hội|Dạng từ, kết hợp từ",l:"Bắt ý nói bằng từ khác",r:"Bài dài|Tìm ý được viết lại",n:"Nói 2 phút|Có mở, thân, kết",w:"Bài luận đủ 4 đoạn",x:"Viết luận 250 từ|Xong trong 40 phút"},
 4:{g:"Câu ước, should have|Suy đoán về quá khứ|Rút gọn mệnh đề quan hệ",v:"Động từ học thuật|Tả xu hướng, số liệu",l:"Bài giảng ngắn|Hiểu thái độ người nói",r:"Bài có lập luận|Đoán ý không nói thẳng",n:"Trả lời câu bất ngờ|Bảo vệ ý kiến",w:"Luận điểm, ví dụ|Ý kiến trái chiều",x:"Đọc một bài báo|Tóm tắt bằng 3 câu"},
 4.5:{g:"Đổi cấu trúc linh hoạt|Câu dài mà không sai",v:"Từ gần nghĩa|Cụm từ tự nhiên",l:"Tốc độ thật|Nhiều giọng khác nhau",r:"Đọc nhanh|Chia giờ cho từng bài",n:"Mở rộng ý|Sửa trọng âm, âm cuối",w:"Dùng từ chính xác|Sửa lỗi hay lặp lại",x:"Xem video 10 phút|Không phụ đề|Hiểu phần lớn"},
 5:{g:"Đảo ngữ|Câu nhấn mạnh|Cấu trúc nhượng bộ|Thức giả định",v:"Sắc thái từ|Thành ngữ|Từ học thuật",l:"Nghe tranh luận|Hiểu ý mỉa mai",r:"Bài phê bình, nghiên cứu|Hiểu hàm ý",n:"Nói trôi chảy|Nói hợp tình huống",w:"Lập luận chặt|Giọng văn nhất quán",x:"Trình bày một quan điểm|Bảo vệ được trong 5 phút"},
 6:{g:"Rà lỗi nhỏ khi nói, viết",v:"Mỗi tuần một chủ đề khó|Ghi cả cụm từ",l:"Podcast dài|Nhiều giọng",r:"Sách, báo, nghiên cứu|Đọc mỗi ngày",n:"Tranh luận|Thuyết trình đều đặn",w:"Mỗi tuần một bài|Nhờ người sửa",x:"Học thứ khác bằng tiếng Anh|Không thấy nặng"}
};
/* Riêng IELTS: cùng các nấc trên, viết bằng thuật ngữ của kỳ thi (thầy dặn 21/12). Dòng ngữ pháp dùng chung với CANHOC. */
const CANHOC_IELTS={
 1:{v:"Family, Food|Home, Daily routine",l:"Part 1: tên, số điện thoại|Part 1: giờ, giá tiền",r:"Scan tên, con số, ngày",n:"Part 1: tự giới thiệu|Part 1: quê, gia đình, nhà",w:"Câu đơn đúng ngữ pháp|Làm nền cho Task 1, 2",x:"Speaking Part 1|Trả lời được 5 câu"},
 2:{v:"Shopping, Travel|Health, Weather",l:"Part 1: Form completion|Nghe đánh vần tên, địa chỉ",r:"Scan email, thông báo|Scan quảng cáo",n:"Part 1: Hobbies, Food|Mỗi câu trả lời 2 ý",w:"Task 1: Bar chart đơn giản|Tả cao, thấp, tăng, giảm",x:"Part 1: mỗi câu được 2 ý|Không dừng lâu"},
 2.5:{v:"Increase, decrease|Remain stable|Collocation: make, do, have",l:"Part 1: Form completion|Part 2: Multiple choice",r:"Skim lấy ý chính|Scan tìm chi tiết",n:"Part 2: nói 1 phút|Cue card tả người, tả nơi",w:"Task 1: paraphrase đề|Task 1: viết Overview",x:"Part 2: một cue card|Nói được 1 phút"},
 3:{v:"Work, Money|Environment, Personality",l:"Part 2: Map labelling|Part 2: Multiple choice|Part 2: Matching",r:"True / False / Not Given|Sentence completion",n:"Part 2: tả người, đồ vật|Part 2: kể trải nghiệm|Nói khoảng 1 phút rưỡi",w:"Task 1: Line graph|Task 1: Bar chart|Task 2: viết một đoạn thân",x:"Viết trọn một bài Task 1|Đủ Overview và số liệu"},
 3.5:{v:"Paraphrase, word form|Collocation theo topic|Education, Technology",l:"Part 3: Multiple choice|Part 3: Matching|Bắt được paraphrase",r:"Skim: Matching headings|Scan: Summary completion",n:"Part 2: nói đủ 2 phút|Part 3: có lý do, ví dụ",w:"Task 1: Pie chart, Table|Task 2: Opinion essay|Task 2: Discussion essay",x:"Viết Task 2 đủ 250 từ|Xong trong 40 phút"},
 4:{v:"Từ học thuật|Fluctuate, peak at|Account for",l:"Part 4: Note completion|Nghe bài giảng dài",r:"Yes / No / Not Given|Matching information|20 phút mỗi passage",n:"Part 3: so sánh|Part 3: nêu nguyên nhân|Part 3: dự đoán tương lai",w:"Task 1: Process, Map|Task 1: Mixed charts|Task 2: Problem, solution|Advantages, disadvantages",x:"Làm trọn 3 passage|Trong 60 phút"},
 4.5:{v:"Less common vocabulary|Collocation tự nhiên|Không lặp từ của đề",l:"Cả 4 part, nhiều accent|Tránh bẫy distractor",r:"Passage 3: theo lập luận|Skim nhanh hơn",n:"Part 3: mở rộng ý|Word stress, final sounds|Intonation",w:"Task 1: so sánh số liệu|Task 2: Two-part question|Topic Crime, Government",x:"Làm trọn đề 4 kỹ năng|Không kỹ năng nào dưới 6.0"},
 5:{v:"Dùng từ chính xác|Idiom đúng chỗ|Đúng sắc thái",l:"Nhắm 30/40 câu đúng|Soát kỹ Part 3, Part 4",r:"Nhắm 30/40 câu đúng|Soát từng câu Not Given",n:"Part 3: chủ đề trừu tượng|Nói dài, ít ngập ngừng",w:"Task 2: quan điểm rõ|Mỗi đoạn một ý chính|Nhiều câu không lỗi",x:"Hai đề liên tiếp đạt 7.0"},
 6:{v:"Mỗi tuần một topic khó|Ghi collocation, ví dụ",l:"Podcast, bài giảng dài|Làm lại Part 4",r:"Báo, bài nghiên cứu|Luyện Passage 3",n:"Thu âm Part 2, Part 3|Tự soát theo 4 tiêu chí",w:"Mỗi tuần một Task 1|Mỗi tuần một Task 2|Nhờ giáo viên chấm",x:"Giữ điểm qua nhiều đề"}
};
/* Đề thi của từng chứng chỉ: dòng đầu cho lúc còn xây nền (dưới B1), dòng hai cho lúc luyện đề. Số câu, số phút theo VSTEP của ĐHQGHN, Aptis ESOL của British Council, ielts.org, ETS. */
const DETHI={
 CEFR:["","Không cần luyện đề|Mỗi ngày nghe hoặc đọc|Chọn thứ mình thích"],
 IELTS:["Chưa cần luyện đề|Chắc nền trước đã","Listening: 4 part, 40 câu|Reading: 3 passage, 60 phút|Writing Task 1: từ 150 từ|Writing Task 2: từ 250 từ|Speaking: Part 1, 2, 3"],
 TOEIC:["Chưa cần luyện đề|Chắc nền trước đã","Nghe: 100 câu, 45 phút|Đọc: 100 câu, 75 phút"],
 APTIS:["Chưa cần luyện đề|Chắc nền trước đã","Ngữ pháp, từ vựng: 50 câu|Phần này 25 phút|Rồi Nghe, Nói, Đọc, Viết"],
 VSTEP:["Chưa cần luyện đề|Chắc nền trước đã","Nghe: 35 câu, 40 phút|Đọc: 40 câu, 60 phút|Viết: 2 bài|Nói: 3 phần"]
};
/* Cách ôn một chủ điểm còn sai: 3 bước cho mỗi kỹ năng. */
const CACHON={
 g:["Đọc lại mẹo và câu đúng","Đặt 5 câu về mình","Nói to, hôm sau nói lại"],
 v:["Chép cả cụm từ","Mỗi cụm đặt một câu","Ôn sau 1 ngày, 3 ngày"],
 l:["Nghe 2 lần, chưa nhìn lời","Mở lời, gạch chỗ sót","Nói đuổi theo"],
 r:["Đọc câu hỏi, gạch từ khóa","Tìm câu cùng ý trong bài","Tự giải thích đáp án"]
};
/* Riêng IELTS: cách ôn phần nghe và đọc, và lịch mỗi ngày 1 giờ. */
const CACHON_IELTS={
 l:["Gạch keyword, đoán loại từ","Nghe lại kèm transcript","Shadowing tới khi kịp"],
 r:["Skim nắm ý chính","Scan theo keyword","Ghi cặp paraphrase"]
};
const MOINGAY=["Ngữ pháp, từ vựng","Nghe, nói theo","Đọc hoặc viết"];
const MOINGAY_IELTS=["Vocabulary, Grammar","Listening, Shadowing","Reading hoặc Writing"];
const GIOI=["💎","Giữ phong độ","Luyện đề thật mỗi tuần|Sửa từng lỗi nhỏ",""];
const NUTLINK="Xem khóa học";
/* Nút mở thẳng Zalo của thầy: điền số điện thoại ("09...") hoặc link Zalo ("https://..."). Để trống thì nút này ẩn.
   Nút Gửi qua Zalo (bảng chia sẻ của điện thoại) không cần dòng này.
   Link mã QR dạng zaloapp.com/qr/p/... chỉ chạy trên điện thoại, nên máy tính tự ẩn nút. Đổi mã QR trong Zalo thì phải thay link ở đây. */
let ZALO="https://zaloapp.com/qr/p/i3e5k0rysjs7";
/* Link của bài test, dùng cho nút Chia sẻ và mã QR. */
const SITE_URL="/*URL*/";
/* Lời thách đấu gửi bạn bè: {ten}, {dung} (số câu đúng), {combo} tự điền. */
const LOIMOI="{ten} đúng {dung} câu, combo x{combo} ở bài test tiếng Anh của thầy Khánh. Bạn làm hơn được không? 🔥";
/* Nơi nhận kết quả ẩn danh (Google Apps Script của thầy, xem cong-cu/thu-ket-qua.gs). Để trống "" thì không gửi gì. */
const THU_KET_QUA="https://script.google.com/macros/s/AKfycby8WQx_nSapUJLWfy9r9bCe7KAakPxLEWe34GBb6DChzY4jf8fzMdzbTx_34G0rNsHY2A/exec";
/* ================= HẾT PHẦN SỬA ================= */
