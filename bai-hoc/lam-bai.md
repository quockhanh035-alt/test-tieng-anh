# Màn chào và lúc làm bài

Đọc trước khi sửa: `06-mo-dau.js`, `07-lam-bai.js`, `05-hieu-ung.js`. Bài học mới thêm vào cuối, một dòng, ghi ngày nếu là lời thầy dặn. Dòng nào bị thay thì sửa tại chỗ, đừng để hai dòng trái nhau.

- Câu sắp xếp lệch chỗ đúng một từ: cho xem lại một lượt, giữ combo, ghi lựa chọn số 5, bộ chấm tính nửa điểm. Tính đủ điểm thì số học sinh bị báo cao bậc tăng từ 9% lên 15% (mô phỏng).
- Màn chào (`06-mo-dau.js`): chữ ký đứng 1,5 giây rồi mờ đi, bàn tay TAP đợi học sinh chạm (cú chạm này mở tiếng cho iPhone), bảng ngủ rồi nháy mắt "tinh", hỏi tên, chọn mức, chọn số câu, đếm Ready 3 2 1 Start. Mỗi phiên chỉ chiếu một lần; bộ kiểm tra bỏ qua bằng `BOCHAO`.
- Màn chọn mức (22/12): bốn ô mức LÀ bốn nút giữ, không có nút Tiếp tục riêng (thầy bác bản có nút riêng). Vừa chạm: ô sáng, nhân vật bảng nói bằng bong bóng nhỏ gọn có đuôi cong chỉ lên miệng (`MOTA`, ba dòng, thầy duyệt chữ); giữ đủ thì sang màn sau; thả sớm thì nhãn "Giữ để chọn" lắc. Bong bóng phải nhỏ hơn hẳn mặt bảng. Máy thấp xếp hai cột thì nhãn nằm dưới các ô (`.goid`). Các ô không xê dịch, không cuộn.
- Ô tên luôn trống khi mở link, máy không nhớ tên người làm trước (thầy dặn 22/12). Tên chỉ còn nằm trong bài đang dở (`kb_cur`) và nút "Làm tiếp bài của ...".
- Bàn tay TAP (`.ban`, `.gon`, `.tiat`): vòng tròn trắng nằm cân quanh đỉnh ngón trỏ. Hộp giả `:before` không ăn theo `box-sizing` chung, nên thêm viền là lệch tâm, phóng to thì trôi xa. Bàn tay chạm mẫu ở lộ trình (`tayChi`) dùng lại hình này, mờ dần 0,6 giây rồi mới gỡ.
- Câu chữa (thầy dặn 22/12, thay cho tay kéo): lời khen bên trái, nút tròn có chân ghi dấu ? (`.hoi`) bên phải; bấm thì mở `.gt` ngay trên nút Tiếp tục, bấm lần nữa thì thu. Câu nào cũng phải có, đúng hay sai: ít nhất là câu đúng viết đầy đủ. Không quay lại kiểu kéo lên. Máy thấp (`html.sq`): lời khen, ? và Tiếp tục nằm một hàng, xếp dọc là tấm cao lên đè vào ô ghép cặp. `.gt` phải vuốt được, vì `#quiz` chặn kéo trang.
- Nút ? và ✕ (`.hoi`): đang mở KHÔNG được giữ kiểu lún, mặt nút lún 3px làm chân ló lên trên và mất chiều sâu (thầy báo 22/12). Chỉ lún khi đang chạm, lúc lún phải cắt chân bằng `clip-path`.
- Mốc combo (x5, x10, ...): chữ to hiện `MOC` = 1,45 giây, lớp phủ `#veil.chan` chặn mọi cú chạm tới khi xong.
- Sao trên thanh combo là dải ảnh vẽ sẵn lặp mãi (`saoThanh`), mỗi lần chấm gỡ dải cũ rồi mới đặt dải mới. Dải chỉ được bắt đầu và dừng ở mép một ngôi sao trọn (`khungSao`), không thì sao ở hai đầu thanh bị cắt nửa. Hạt nổ dán từ ảnh nhỏ (`hat`), chỉ xóa vùng vừa vẽ.
- Vệt sáng trên thanh năng lượng: khung dài hơn thanh đúng một vệt và dịch 100% bề ngang, nên hết vòng thì vệt đã ra hẳn ngoài. Lớp `hit` từng đè mất vòng lặp, làm vệt chạy một lần rồi tắt. `nhe-may.py` canh cả sao lẫn vệt sáng.
- Màu combo (`TIER`): x5 vàng, x10 cam, từ x15 đỏ tím (thầy dặn 22/12).
- Thư, tin nhắn trong câu đọc: xuống dòng trước tên người viết, trang tự thêm gạch ngang và viết nghiêng (`thu`).
- Làm vội (`khoan()`, màn `#r0`): từ 40% số câu vừa sai vừa bấm dưới 2,5 giây (4,5 giây với dạng kéo thả), hoặc trung bình dưới 3,5 giây một câu mà đúng dưới nửa. Luôn cho nút "Vẫn xem kết quả".
