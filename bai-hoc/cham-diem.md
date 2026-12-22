# Độ khó và chấm điểm

Đọc trước khi sửa: `cham-diem.js`, `ngan-hang-cau-hoi.js`. Bài học mới thêm vào cuối, một dòng, ghi ngày nếu là lời thầy dặn. Dòng nào bị thay thì sửa tại chỗ, đừng để hai dòng trái nhau.

- Độ khó hiện là ước lượng, chưa hiệu chỉnh bằng học sinh thật. Giám khảo AI giúp bắt câu sai bậc, không thay được người thật.
- Đổi bậc hoặc độ khó nhiều câu: tăng `THANG` (`03-am-thanh.js`) và `BANTHANG` (`08-ket-qua.js`). Đổi số ô chữ của một câu: tăng `v` trong `draw()` và `06-mo-dau.js`. Quên thì học sinh mất tiếng, thấy ô hỏng hoặc bị so điểm hai thang khác nhau.
- Độ khó (`mucKho` trong `cham-diem.js`), luật thầy quyết chiều 19/12: 10 câu đầu dễ để giữ mạch; đã có combo x10 thì mỗi câu đúng lên nửa bậc (bài 40 câu: 0,3 bậc); sai 2 câu liên tiếp thì xuống nửa bậc; sai một câu thì giữ nguyên. Sửa chỗ này thì mô phỏng lại cả 25 và 40 câu rồi chạy `kiem-tra/nguoi-dung.py`.
- Không còn nút "Tôi không chắc" (thầy bỏ 18/12): học sinh không biết sẽ đoán. Mô phỏng: tỉ lệ bị báo cao bậc tăng từ khoảng 6 đến 7% lên 13 đến 16%. Thầy chọn chấm khắt khe hơn (19/12): `GUESS` 0,25 và `CHAT` trừ 0,1 bậc, kéo về khoảng 9% (25 câu) và 6% (40 câu). Mã kết quả đổi sang số đầu 4.
- Đừng đưa số câu cho giám khảo: ngân hàng xếp theo bậc nên nhìn số là đoán được bậc.
