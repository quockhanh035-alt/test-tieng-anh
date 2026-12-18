/* ================= PHẦN BẠN CÓ THỂ SỬA =================
   Gợi ý lộ trình theo từng bậc. Điền link (Zalo, YouTube, trang khóa học) vào "link" thì nút sẽ tự hiện. */
const COURSES={
 A0:{ten:"Khóa miễn phí A0 → A2",moTa:"Bắt đầu từ bài đầu tiên: câu chào, động từ to be và những từ dùng hằng ngày.",link:""},
 A1:{ten:"Khóa miễn phí A0 → A2",moTa:"Bạn đã có nền, hãy vào nửa sau của khóa: các thì cơ bản và giao tiếp hằng ngày.",link:""},
 A2:{ten:"Khóa tiền luyện thi A2 → B1",moTa:"Đủ nền để học tiền luyện thi. Lên B1 rồi hãy vào luyện IELTS, TOEIC hoặc Aptis.",link:""},
 B1:{ten:"Luyện thi IELTS",moTa:"Bạn có thể bắt đầu luyện thi, vừa học dạng bài vừa mở rộng từ vựng và ngữ pháp lên B2.",link:""},
 B2:{ten:"Luyện thi IELTS nâng cao",moTa:"Nền đã chắc. Nên tập trung vào Viết, Nói và cách xử lý câu khó.",link:""},
 C1:{ten:"Luyện thi IELTS mục tiêu 7.0 trở lên",moTa:"Trình độ đã cao. Nên luyện đề thật và nhờ chấm chi tiết bài Viết, Nói.",link:""}
};
const NUTLINK="Xem khóa học";
/* Nút mở thẳng Zalo của thầy: điền số điện thoại ("09...") hoặc link Zalo ("https://..."). Để trống thì nút này ẩn.
   Nút Gửi qua Zalo (bảng chia sẻ của điện thoại) không cần dòng này.
   Link mã QR dạng zaloapp.com/qr/p/... chỉ chạy trên điện thoại, nên máy tính tự ẩn nút. Đổi mã QR trong Zalo thì phải thay link ở đây. */
let ZALO="https://zaloapp.com/qr/p/i3e5k0rysjs7";
/* Link của bài test, dùng cho nút Chia sẻ và mã QR. */
const SITE_URL="/*URL*/";
const LOIMOI="Thử xem tiếng Anh của bạn đang ở bậc nào, từ A0 đến C1. Bài test ngắn, khoảng 10 phút, có kết quả ngay:";
/* Link Google Apps Script nhận kết quả ẩn danh (không có tên), xem cong-cu/thu-ket-qua.gs. Để trống thì không gửi gì. */
const THU_KET_QUA="https://script.google.com/macros/s/AKfycby8WQx_nSapUJLWfy9r9bCe7KAakPxLEWe34GBb6DChzY4jf8fzMdzbTx_34G0rNsHY2A/exec";
/* ================= HẾT PHẦN SỬA ================= */
