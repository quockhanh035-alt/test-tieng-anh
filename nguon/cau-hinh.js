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
   Nguồn: Cambridge English, "Guided learning hours" (A1 90-100, A2 180-200, B1 350-400, B2 500-600, C1 700-800 giờ), lấy số ở giữa. Muốn dùng số theo kinh nghiệm dạy thì sửa ở đây; để [] thì ẩn số giờ.
   GIOMOC: tên mốc ở đầu bậc B2 và đầu bậc C1 của từng chứng chỉ. */
const GIOHOC=[0,95,190,375,550,750];
const GIOMOC={CEFR:["B2","C1"],IELTS:["IELTS 5.5","IELTS 7.0"],TOEIC:["TOEIC 785","TOEIC 945"],APTIS:["APTIS B2","APTIS C"],VSTEP:["VSTEP bậc 4","VSTEP bậc 5"]};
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
