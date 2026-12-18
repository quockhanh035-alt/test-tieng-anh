
const IELTS=["Dưới 4.0","Dưới 4.0","Dưới 4.0","4.0 – 5.0","5.5 – 6.5","7.0 trở lên"];
/* Điểm tương đương để vẽ ở trang báo cáo. IELTS theo bảng của ielts.org; TOEIC Nghe Đọc theo điểm tối thiểu của ETS (cộng nghe với đọc); Aptis báo thẳng bậc CEFR, trên B2 ghi là C. */
const QUYDOI=[["IELTS","#E5194B",["< 4.0","< 4.0","< 4.0","4.0 – 5.0","5.5 – 6.5","7.0 +"]],["TOEIC","#2F74D0",["< 120","120 – 220","225 – 545","550 – 780","785 – 940","945 +"]],["APTIS","#8348C9",["A0","A1","A2","B1","B2","C"]]];
/* Mỗi bậc làm được gì: 3 dòng thật ngắn, mỗi dòng phải vừa một hàng trên điện thoại. Viết gọn theo bảng mô tả CEFR (A0 không có trong CEFR). */
const BH=[["Biết vài từ quen thuộc","Chào hỏi được vài câu","Cần nghe thật chậm"],
["Nói được tên, nơi ở","Hiểu câu ngắn, nói chậm","Đọc được tin nhắn dễ"],
["Mua đồ, hỏi đường được","Hiểu thông báo ngắn","Kể được việc hằng ngày"],
["Tự xoay xở khi du lịch","Kể chuyện, nêu ý kiến","Nghe hiểu chuyện quen"],
["Đọc hiểu bài khó","Nói chuyện khá tự nhiên","Viết rõ ý, có lý lẽ"],
["Hiểu bài dài và khó","Hiểu cả ý nói ngầm","Nói trôi chảy, ít ngập ngừng"]];
const SN={g:"Ngữ pháp",v:"Từ vựng",l:"Nghe",r:"Đọc"}, TOTAL=25, N=()=>S&&S.total||TOTAL;
