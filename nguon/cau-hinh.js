/* ================= PHẦN BẠN CÓ THỂ SỬA =================
   Lộ trình gợi ý. Mỗi bước: [biểu tượng, tên, một dòng mô tả ngắn, link khóa học]. Điền link vào ô cuối thì nút "Xem khóa học" tự hiện.
   NEN, TIEN dùng chung cho mọi chứng chỉ. Mỗi chứng chỉ có "thi" (từ B1 lên B2) và "cao" (từ B2 lên C1). */
const NEN=["🌱","Khóa miễn phí A0 → A2","Câu chào, các thì cơ bản, từ dùng hằng ngày",""];
const TIEN=["🧱","Khóa tiền luyện thi A2 → B1","Chắc ngữ pháp, từ vựng rồi mới luyện đề",""];
const LOTRINH={
 CEFR:{thi:["🚀","Lên bậc B2","Đọc nghe nhiều hơn, tập nói ra ý của mình",""],cao:["🧗","Chạm bậc C1","Dùng tiếng Anh linh hoạt khi học và làm",""],dich:["","","","B2","C1","C1"]},
 IELTS:{thi:["🎯","Luyện thi IELTS","Quen dạng bài, nhắm 5.5 – 6.5",""],cao:["🧗","IELTS nâng cao","Luyện đề thật, nhờ chấm kỹ Writing và Speaking",""],dich:["","","","6.5","7.0+","7.0+"]},
 TOEIC:{thi:["🎯","Luyện thi TOEIC","Nghe và Đọc theo từng phần, nhắm 785",""],cao:["🧗","TOEIC nâng cao","Đọc nhanh hơn, bớt sai vì vội",""],dich:["","","","785+","945+","945+"]},
 APTIS:{thi:["🎯","Luyện thi APTIS","Ngữ pháp, từ vựng và đủ 4 kỹ năng",""],cao:["🧗","APTIS nâng cao","Nói và Viết gãy gọn, đúng giờ",""],dich:["","","","B2","C","C"]},
 VSTEP:{thi:["🎯","Luyện thi VSTEP","Đủ 4 kỹ năng, nhắm bậc 4",""],cao:["🧗","VSTEP nâng cao","Luyện Viết, Nói theo đề, nhắm 8.5",""],dich:["","","","Bậc 4","Bậc 5","Bậc 5"]}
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
/* Riêng IELTS: cùng các nấc trên, viết bằng thuật ngữ của kỳ thi (thầy dặn 21/12). Dòng ngữ pháp dùng chung với CANHOC. */
const CANHOC_IELTS={
 1:{v:"Topic Family, Food, Home, Daily routine",l:"Part 1: nghe tên, số điện thoại, giờ, giá tiền",r:"Tập Scan: tìm tên, con số, ngày tháng trong đoạn ngắn",n:"Part 1: tự giới thiệu, nói về quê, gia đình, nhà ở",w:"Viết câu đơn đúng chủ ngữ, động từ, làm nền cho Task 1 và Task 2",x:"trả lời được 5 câu hỏi Speaking Part 1 về bản thân"},
 2:{v:"Topic Shopping, Travel, Health, Weather",l:"Part 1: Form completion, nghe đánh vần tên và địa chỉ",r:"Scan email, thông báo, quảng cáo để tìm chi tiết",n:"Part 1: Hobbies, Food, Weather, mỗi câu trả lời 2 ý",w:"Làm quen Bar chart đơn giản: cao nhất, thấp nhất, tăng, giảm",x:"trả lời Speaking Part 1 mỗi câu được 2 ý, không dừng lâu"},
 2.5:{v:"Từ tả xu hướng: increase, decrease, remain stable. Collocation với make, do, have",l:"Part 1 và Part 2: Form completion, Multiple choice",r:"Skim lấy ý chính từng đoạn, Scan tìm chi tiết",n:"Part 2: nói 1 phút theo cue card tả người, tả nơi chốn",w:"Task 1: viết câu mở bài (paraphrase đề) và đoạn Overview",x:"nói được 1 phút theo một cue card Part 2"},
 3:{v:"Topic Work, Money, Environment, Personality",l:"Part 2: Map labelling, Multiple choice, Matching",r:"Passage 1: True / False / Not Given, Sentence completion",n:"Part 2: tả người, đồ vật, trải nghiệm, nói khoảng 1 phút rưỡi",w:"Task 1: Line graph, Bar chart. Task 2: một đoạn thân bài có ý chính, lý do, ví dụ",x:"viết được một bài Task 1 đủ Overview và số liệu"},
 3.5:{v:"Paraphrase, word form, collocation theo topic Education, Technology",l:"Part 3: Multiple choice, Matching, bắt được paraphrase",r:"Skim để làm Matching headings, Scan để làm Summary completion",n:"Part 2 nói đủ 2 phút. Part 3 trả lời có lý do và ví dụ",w:"Task 1: Pie chart, Table. Task 2: Opinion essay, Discussion essay về Education, Technology",x:"viết xong một bài Task 2 đủ 250 từ trong 40 phút"},
 4:{v:"Từ học thuật, từ tả số liệu: fluctuate, account for, peak at",l:"Part 4: Note completion, nghe bài giảng dài",r:"Yes / No / Not Given, Matching information, mỗi passage khoảng 20 phút",n:"Part 3: so sánh, nêu nguyên nhân, dự đoán tương lai",w:"Task 1: Process, Map, Mixed charts. Task 2: Problem and solution, Advantages and disadvantages về Environment, Health",x:"làm trọn 3 passage Reading trong 60 phút"},
 4.5:{v:"Less common vocabulary, collocation tự nhiên, tránh lặp từ của đề",l:"Cả 4 part, nhiều accent, tránh bẫy distractor",r:"Passage 3: theo được lập luận của tác giả, Skim nhanh hơn",n:"Mở rộng ý ở Part 3, sửa word stress, final sounds, intonation",w:"Task 1: chọn lọc và so sánh số liệu. Task 2: Two-part question về Crime, Government, Globalisation",x:"làm trọn một đề 4 kỹ năng, không kỹ năng nào dưới 6.0"},
 5:{v:"Dùng từ chính xác, idiom đúng chỗ, đúng sắc thái",l:"Nhắm khoảng 30 câu đúng trên 40, soát kỹ Part 3 và Part 4",r:"Nhắm khoảng 30 câu đúng trên 40 (Academic), soát từng câu Not Given",n:"Part 3 chủ đề trừu tượng, nói dài, ít ngập ngừng",w:"Task 2: quan điểm rõ suốt bài, mỗi đoạn một ý chính, nhiều câu không lỗi",x:"làm hai đề liên tiếp đều đạt 7.0"},
 6:{v:"Mỗi tuần một topic khó, ghi cả collocation và ví dụ",l:"Nghe podcast, bài giảng dài, rồi làm lại Part 4",r:"Đọc báo và bài nghiên cứu, luyện Passage 3",n:"Thu âm Part 2, Part 3, tự soát theo 4 tiêu chí chấm",w:"Mỗi tuần một Task 1 và một Task 2, nhờ giáo viên chấm",x:"giữ được điểm qua nhiều đề liên tiếp"}
};
/* Đề thi của từng chứng chỉ: dòng đầu cho lúc còn xây nền (dưới B1), dòng hai cho lúc luyện đề. Số câu, số phút theo VSTEP của ĐHQGHN, Aptis ESOL của British Council, ielts.org, ETS. */
const DETHI={
 CEFR:["","Không cần luyện đề. Mỗi ngày nghe hoặc đọc một thứ mình thích"],
 IELTS:["Chưa cần luyện đề, chắc nền trước đã","Listening 4 part, 40 câu. Reading 3 passage, 40 câu, 60 phút. Writing Task 1 ít nhất 150 từ, Task 2 ít nhất 250 từ. Speaking Part 1, 2, 3"],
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
/* Riêng IELTS: cách ôn phần nghe và đọc, và lịch mỗi ngày 1 giờ. */
const CACHON_IELTS={
 l:["Đọc câu hỏi trước, gạch keyword, đoán loại từ cần điền","Nghe lại kèm transcript, gạch chỗ paraphrase","Shadowing đoạn đó tới khi kịp tốc độ"],
 r:["Skim cả đoạn để nắm ý chính","Scan theo keyword để tìm đúng câu chứa đáp án","Ghi lại cặp paraphrase giữa câu hỏi và bài đọc"]
};
const MOINGAY=["ngữ pháp và từ vựng","nghe, rồi nói theo","đọc, hoặc viết vài câu"];
const MOINGAY_IELTS=["Vocabulary và Grammar theo topic","Listening, rồi shadowing hoặc trả lời một câu Speaking","Reading (Skim, Scan), hoặc viết một đoạn Writing"];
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
