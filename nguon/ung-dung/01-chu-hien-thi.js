
const IELTS=["Dưới 4.0","Dưới 4.0","Dưới 4.0","4.0 – 5.0","5.5 – 6.5","7.0 trở lên"];
/* Biểu hiện thường thấy của người ở mỗi bậc, viết gọn theo bảng mô tả chung của CEFR (A0 không có trong CEFR). Đây là mô tả BẬC, không phải điều bài test đo được ở từng người. */
const BH=[["Nhận ra một số từ quen thuộc","Chào hỏi được bằng vài câu học sẵn","Cần người nói thật chậm, có hình minh họa"],
["Giới thiệu được tên, nơi ở, người quen","Hiểu câu ngắn khi người khác nói chậm và rõ","Đọc được biển báo, tin nhắn rất đơn giản"],
["Mua sắm, hẹn giờ, hỏi đường được","Hiểu ý chính của thông báo ngắn, rõ ràng","Kể được vài câu về bản thân và việc quen thuộc"],
["Xoay xở được khi đi du lịch","Kể được trải nghiệm, nêu ý kiến kèm lý do ngắn","Hiểu ý chính khi nghe nói rõ về chuyện quen thuộc"],
["Hiểu ý chính của bài phức tạp","Nói chuyện khá tự nhiên với người bản ngữ","Viết rõ ràng, nêu được mặt lợi và mặt hại"],
["Hiểu bài dài, khó và nhận ra hàm ý","Diễn đạt trôi chảy, ít phải dừng tìm từ","Dùng tiếng Anh linh hoạt khi học và làm việc"]];
const SN={g:"Ngữ pháp",v:"Từ vựng",l:"Nghe",r:"Đọc"}, TOTAL=25, N=()=>S&&S.total||TOTAL;
