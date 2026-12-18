
const IELTS=["Dưới 4.0","Dưới 4.0","Dưới 4.0","4.0 – 5.0","5.5 – 6.5","7.0 trở lên"];
/* Điểm tương đương. IELTS theo bảng của ielts.org; TOEIC Nghe Đọc theo điểm tối thiểu của ETS (cộng nghe với đọc); Aptis báo thẳng bậc CEFR, trên B2 ghi là C; VSTEP theo khung 6 bậc (bậc 3 đến 5 có thang điểm 10 của VSTEP.3-5). */
const QUYDOI={IELTS:["< 4.0","< 4.0","< 4.0","4.0 – 5.0","5.5 – 6.5","7.0 +"],TOEIC:["< 120","120 – 220","225 – 545","550 – 780","785 – 940","945 +"],APTIS:["A0","A1","A2","B1","B2","C"],VSTEP:["Chưa xếp bậc","Bậc 1","Bậc 2","Bậc 3","Bậc 4","Bậc 5"]};
/* Mỗi bậc làm được gì: 3 dòng thật ngắn, mỗi dòng vừa một hàng trên điện thoại. Viết gọn theo bảng mô tả CEFR (A0 không có trong CEFR). */
const BH=[[["👀","Biết vài từ quen thuộc"],["👋","Chào hỏi được vài câu"],["🐢","Cần nghe thật chậm"]],
[["🙋","Nói được tên, nơi ở"],["👂","Hiểu câu ngắn, nói chậm"],["💬","Đọc được tin nhắn dễ"]],
[["🛒","Mua đồ, hỏi đường được"],["📢","Hiểu thông báo ngắn"],["☀️","Kể được việc hằng ngày"]],
[["✈️","Tự xoay xở khi du lịch"],["🗣️","Kể chuyện, nêu ý kiến"],["🎧","Nghe hiểu chuyện quen"]],
[["📰","Đọc hiểu bài khó"],["😎","Nói chuyện khá tự nhiên"],["✍️","Viết rõ ý, có lý lẽ"]],
[["📚","Hiểu bài dài và khó"],["🤫","Hiểu cả ý nói ngầm"],["🎤","Nói trôi chảy, ít vấp"]]];
const SN={g:"Ngữ pháp",v:"Từ vựng",l:"Nghe",r:"Đọc"}, TOTAL=25, N=()=>S&&S.total||TOTAL;
