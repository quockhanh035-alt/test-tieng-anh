# Giao diện chung, iPhone, máy nóng

Đọc trước khi sửa: `giao-dien.css`, `04-nhan-vat.js`, `05-hieu-ung.js`, `02-tien-ich.js`. Bài học mới thêm vào cuối, một dòng, ghi ngày nếu là lời thầy dặn. Dòng nào bị thay thì sửa tại chỗ, đừng để hai dòng trái nhau.

- Máy nóng, giật: thầy KHÔNG muốn cắt bớt hiệu ứng, phải làm cho nhẹ. Hiệu ứng chạy mãi chỉ được dịch, xoay, phóng to, đổi độ trong, trên một miếng riêng. Không làm chuyển động cho phần bên trong SVG, bóng đổ, nền, màu. Muốn quầng sáng thở thì chồng một lớp bóng đứng yên rồi đổi độ trong (`.quang`, `.lq`). Thang đo dùng `tachNac()` (cột, sao, kim) và `tachLop()` (số điểm, lấp lánh), bảng nhảy dùng `tachMat()`, tia nắng là ảnh vẽ sẵn (`tiaAnh`). Sửa xong chạy `kiem-tra/nhe-may.py`: mọi màn phải gần 0 lần vẽ lại mỗi giây.
- Giấu gì ở mép dưới thì phải ẩn hẳn (`visibility:hidden`), đừng chỉ đẩy ra ngoài màn hình: trên iPhone vùng dưới mép vẫn thấy được sau thanh công cụ trong suốt của Safari. Nút Kiểm tra từng lộ ra lúc đếm Ready 3 2 1 vì vậy.
- Nút giữ (`giuNut`): màu dâng do mã tính từng khung hình bằng `clip-path`, không dùng animation của CSS (từng làm nút xanh ngay lập tức). Lớp màu `i` gồm cả mặt (`:after`) lẫn chân nút (`:before`), nên chân đổi màu cùng mặt. Chân thấp hơn 6px thì đặt `--cs`. Tuỳ chọn `xuong` (vừa đặt tay), `som` (thả sớm). Mỗi lúc chỉ một nút được giữ (`giuNut.dang`).
- Nút tròn có chiều sâu: lồng hai hình tròn (xem `.spk`), đừng dùng bóng đổ lệch xuống, nhìn sẽ thành bầu dục.
- Chân nút (chiều sâu) phải cùng tông với mặt nút, tối hơn: nút trắng viền #A5D3D5 chân #6FB3B7, thẻ trắng chân #CFE3E4, khung quà chân #08262A. Từng có nút mặt xanh lá chân cam, khung xanh đậm chân xanh nhạt.
- Cấm bôi đen chữ khi giữ ngón tay: đặt `user-select:none` cho mọi phần tử, chỉ mở ở ô gõ, ảnh kết quả (giữ để lưu) và trang giáo viên. Thêm ô gõ mới thì không cần làm gì.
- Tên lớp dùng chung là bẫy: miệng nhân vật và mỏm kéo từng cùng tên `mom`, làm miệng đè lên mắt và mỏm lệch khỏi giữa. Miệng là `.lam`, tay nắm là `.nkeo`. Đặt tên lớp mới thì tìm trong cả `nguon/` trước.
- Đừng đặt lớp `c0` đến `c4` cho hình vẽ: trùng với lớp có sẵn, từng làm mất chân của bảng.
- Sao và hạt: `emit()` tự đổi hướng để không bay qua mép trên, vì trên iPhone mép trên trang nằm ngay dưới thanh tiêu đề.
- Mặt nhân vật thu nhỏ bằng `width` và `height`, không dùng `transform`: miệng là miếng riêng đang chạy `transform` nên sẽ đứng lại chỗ cũ.
- Cửa sổ mở bằng `moHop()`, đóng bằng dấu X góc phải, tối đa một dòng giải thích. Thầy không thích chữ giải thích dài.
- Lời báo (`toast`) khi có cửa sổ đang mở phải nằm trong cửa sổ đó, không thì bị che.
- Rung máy: Android dùng `rung()`. iPhone từ iOS 26.5 chặn trang web tự rung, đừng thử lại các mẹo cũ; dùng rung lắc màn hình `lac()`.

## Cách dựng
- Safari trên iPhone là máy chính của học sinh. Tránh tính năng Safari 16 chưa có.
- Trang còn được nhúng trong khung bị giới hạn: không dùng form, không dựa vào localStorage (đã có `store` bọc sẵn).
- Cỡ bảng và nút tính trong `size()`, chữ trong bảng xếp bằng `lay()`, chống tràn bằng `fitWork()`. Sửa ở ba chỗ này thay vì đặt số cứng.
- Dạng bài mới phải có đủ: cách hiện, cách chấm, đáp án khi sai, kéo hoặc chạm, và bài kiểm tra trong `bo-cuc.py`, `lam-bai.py`.

## Tiêu chuẩn màn hình
- Nút chính nằm vùng ngón cái. Vùng chạm tối thiểu 44 px, máy rất nhỏ được 35 px.
- Mỗi màn hình một việc chính. Tối đa 4 cỡ chữ. Chữ bài đọc từ 15 px trên iPhone.
- Chữ và nền tương phản ít nhất 4,5:1. Không chỉ dùng màu để báo đúng sai.
- Hiệu ứng dưới 0,5 giây, trừ lúc ăn mừng, không chặn thao tác. Tắt khi máy bật "Giảm chuyển động".
