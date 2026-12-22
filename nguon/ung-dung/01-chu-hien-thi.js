
/* IELTS ước tính ra một điểm chính xác tới nửa band, không ghi khoảng: lấy vị trí của học sinh trong bậc CEFR (trình độ t chạy liên tục) rồi đặt lên dải điểm IELTS của bậc đó. A0 1.0–1.5, A1 2.0–2.5, A2 3.0–3.5, B1 4.0–5.0, B2 5.5–6.5. Từ C1 trở lên chỉ ghi "7.0+", kim chỉ 7 (thầy dặn 22/12). */
const KBI=[[1,1.5],[2,2.5],[3,3.5],[4,5],[5.5,6.5],[7,7]];
const diemIELTS=g=>{const [a,b]=KBI[g.lv],n=(b-a)*2+1,f=g.t-CUT-g.lv,x=Math.max(0,Math.min(.999,f));return a+Math.floor(x*n)/2};
const ielts=g=>diemIELTS(g).toFixed(1)+(g.lv===5?"+":"");
/* Điểm tương đương. IELTS theo bảng của ielts.org; TOEIC Nghe Đọc theo điểm tối thiểu của ETS (cộng nghe với đọc); Aptis báo thẳng bậc CEFR, trên B2 ghi là C; VSTEP theo khung 6 bậc (bậc 3 đến 5 có thang điểm 10 của VSTEP.3-5). */
const QUYDOI={TOEIC:["< 120","120 – 220","225 – 545","550 – 780","785 – 940","945 +"],APTIS:["A0","A1","A2","B1","B2","C"],VSTEP:["Chưa xếp bậc","Bậc 1","Bậc 2","Bậc 3","Bậc 4","Bậc 5"]};
const quyDoi=(k,g)=>k==="IELTS"?ielts(g):k==="CEFR"?LV[g.lv]:QUYDOI[k][g.lv];
/* Mỗi bậc làm được gì: 3 dòng thật ngắn, mỗi dòng vừa một hàng trên điện thoại. Viết gọn theo bảng mô tả CEFR (A0 không có trong CEFR). */
const BH=[[["👀","Biết vài từ quen thuộc"],["👋","Chào hỏi được vài câu"],["🐢","Cần nghe thật chậm"]],
[["🙋","Nói được tên, nơi ở"],["👂","Hiểu câu ngắn, nói chậm"],["💬","Đọc được tin nhắn dễ"]],
[["🛒","Mua đồ, hỏi đường được"],["📢","Hiểu thông báo ngắn"],["☀️","Kể được việc hằng ngày"]],
[["✈️","Tự xoay xở khi du lịch"],["🗣️","Kể chuyện, nêu ý kiến"],["🎧","Nghe hiểu chuyện quen"]],
[["📰","Đọc hiểu bài khó"],["😎","Nói chuyện khá tự nhiên"],["✍️","Viết rõ ý, có lý lẽ"]],
[["📚","Hiểu bài dài và khó"],["🤫","Hiểu cả ý nói ngầm"],["🎤","Nói trôi chảy, ít vấp"]]];
/* Từng bậc làm được gì ở bốn kỹ năng: l nghe, r đọc, n nói, w viết. Viết gọn theo bảng tự đánh giá của CEFR. */
const LAMDUOC=[
{l:"Nghe ra vài từ quen khi nói thật chậm",r:"Nhận ra vài từ, tên và con số",n:"Chào hỏi, nói được tên mình",w:"Viết được tên, số và vài từ"},
{l:"Hiểu câu rất ngắn về bản thân, gia đình",r:"Đọc biển báo, thực đơn, tin nhắn ngắn",n:"Hỏi và trả lời câu đơn giản về mình",w:"Điền phiếu thông tin, viết vài câu"},
{l:"Nắm ý chính của thông báo ngắn, rõ",r:"Tìm thông tin trong quảng cáo, lịch, email",n:"Kể việc hằng ngày, mua đồ, hỏi đường",w:"Viết tin nhắn và email ngắn"},
{l:"Nghe hiểu chuyện quen ở lớp, ở chỗ làm",r:"Đọc hiểu bài viết dùng từ thông dụng",n:"Kể chuyện, nêu ý kiến kèm lý do",w:"Viết đoạn văn liền mạch về chủ đề quen"},
{l:"Theo được bài nói dài, tin tức, nhiều phim",r:"Đọc bài báo có quan điểm riêng",n:"Nói chuyện khá tự nhiên với người bản xứ",w:"Viết luận rõ ý, có lý lẽ hai phía"},
{l:"Hiểu bài nói dài, cả khi ý không nói thẳng",r:"Hiểu văn bản dài, khó, nhiều văn phong",n:"Diễn đạt trôi chảy, ít phải tìm từ",w:"Viết chặt chẽ về chủ đề khó"}];
/* Màn chọn mức: chạm một mức thì nhân vật bảng nói ngắn mức đó gồm những gì. Bốn mức ứng với A1, A2, B1, B2. Mỗi dòng dưới 22 chữ cái. THẦY DUYỆT VÀ SỬA CHỮ Ở ĐÂY. */
const MOTA=[[["👋","Biết vài câu chào"],["🔤","Biết ít từ vựng"],["🐢","Nghe thật chậm"]],
[["🙋","Giới thiệu bản thân"],["🛒","Mua đồ, hỏi đường"],["💬","Nói câu ngắn"]],
[["🗣️","Kể được câu chuyện"],["✈️","Tự đi du lịch"],["📖","Đọc bài quen thuộc"]],
[["🎬","Xem phim, đọc báo"],["😎","Nói khá tự nhiên"],["✍️","Viết bài có lý lẽ"]]];
const SN={g:"Ngữ pháp",v:"Từ vựng",l:"Nghe",r:"Đọc"}, TOTAL=25, N=()=>S&&S.total||TOTAL;
