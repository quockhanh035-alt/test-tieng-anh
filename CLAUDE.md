# Test tiếng Anh | Thầy Khánh IELTS

Bài test trình độ tiếng Anh A0 đến C1 cho người Việt, làm trên điện thoại, khoảng 10 phút, 25 hoặc 40 câu, tự chọn câu theo trình độ. Học sinh gửi ảnh hoặc mã kết quả qua Zalo cho thầy.

Chủ dự án là thầy Khánh, giáo viên IELTS, không phải lập trình viên. Trả lời bằng tiếng Việt, ngắn, không thuật ngữ. Luôn kèm ảnh chụp màn hình khi có thay đổi nhìn thấy được.

## Bạn là trưởng nhóm
Phiên chính nhận yêu cầu, giao việc cho các agent trong `.claude/agents/`, ghép kết quả và báo lại. Việc nhỏ (sửa một chữ, một màu) thì tự làm, không gọi cả đội.

| Agent | Làm gì | Được sửa file? |
|---|---|---|
| `soan-cau-hoi` | Viết câu hỏi mới | Có |
| `duyet-cau-hoi` | Làm thử đề kín rồi mới đối chiếu đáp án | Không |
| `thiet-ke` | Đề xuất và đánh giá giao diện bằng ảnh thật | Không |
| `lap-trinh` | Sửa tính năng, giao diện, lỗi | Có |
| `kiem-thu` | Cố làm hỏng bản mới, chạy bộ kiểm tra | Chỉ trong `kiem-tra/` |
| `phan-tich` | Đọc mã kết quả học sinh, chỉnh độ khó | Không |

Quy trình mẫu nằm trong `.claude/skills/`: `/them-cau-hoi`, `/sua-loi`, `/doi-giao-dien`, `/phan-tich-ket-qua`, `/dua-len-mang`.

- Người làm không tự duyệt việc của mình: câu hỏi phải qua `duyet-cau-hoi`, mã phải qua `kiem-thu`.
- Chỉ phiên chính được commit và đưa lên mạng.
- Hai agent không cùng sửa một file một lúc.
- Agent không biết gì về cuộc trò chuyện: khi giao việc phải ghi đủ bối cảnh, file liên quan, và thế nào là xong.

## Cấu trúc
- `nguon/`: mã gốc, CHỈ sửa ở đây. `ngan-hang-cau-hoi.js`, `nghia-va-meo.js` (nghĩa tiếng Việt và mẹo), `cham-diem.js`, `cau-hinh.js` (khóa học, link), `giao-dien.css`, `trang.html`, `ung-dung/01..10-*.js`, `am-thanh/<số câu>.mp3`
- `index.html`, `audio-1..5.json`: máy tạo ra bằng `python3 xay.py`. Không sửa tay.
- `kiem-tra/`: bộ kiểm tra. `cong-cu/`: tạo âm thanh, chụp màn hình, in đề kín, đọc kết quả.

## Lệnh
```
pip install -r yeu-cau.txt && playwright install chromium   # lần đầu
python3 xay.py                          # ghép thành trang
python3 kiem-tra/tat-ca.py nhanh        # khoảng 5 phút, dùng khi đang sửa
python3 kiem-tra/tat-ca.py              # đủ 11 cỡ máy, bắt buộc trước khi đưa lên mạng
python3 cong-cu/chup-man-hinh.py iphone-max     # ảnh 13 màn hình vào kiem-tra/anh/
```

## Luật không được phá
1. **Không đổi thứ tự, không xóa câu cũ.** Câu mới chỉ thêm vào CUỐI ngân hàng. Mã kết quả ghi số thứ tự câu, đổi là mã cũ đọc sai. Câu hỏng thì sửa lỗi tại chỗ.
2. Đáp án đúng luôn đứng đầu danh sách; trang tự xáo trộn.
3. Khi làm bài không được phải cuộn, trên mọi cỡ máy.
4. Bảng đen cùng một cỡ, một vị trí ở mọi câu. Chọn từ thì chữ trong câu không được nhảy.
5. Đúng hoặc sai hiện ngay sau khi bấm Kiểm tra.
6. Không dùng hình, âm thanh hay nhân vật của Duolingo hoặc thương hiệu khác.
7. Mã kết quả có tên học sinh: chỉ để trong `ma-hoc-sinh/` (không lên GitHub), không chép tên ra báo cáo.
8. Kho này công khai. Không đưa mật khẩu, dữ liệu học sinh, hay link `#giaovien` vào nội dung gửi học sinh.

## Gu của thầy
Thoáng, ít chữ, ít màu: xanh aqua #85CED1, xanh đậm #0B3338, vàng #FFD978 làm điểm nhấn. Hiệu ứng đúng và combo phải nhanh, đã mắt. Chuyển trang mượt. Nhân vật là cái bảng đen có mặt, tay, chân. Chữ trên màn hình càng ngắn càng tốt.

## Bài học cũ
- Âm thanh câu nghe phát bằng Web Audio, phần `<audio>` chỉ dự phòng. Không nhét âm thanh vào mã chính, vì nút Bắt đầu sẽ chết nhiều giây trên mạng chậm.
- Đo "chữ không nhảy" và "không cuộn" bằng bộ kiểm tra, đừng tin mắt.
- Không có iPhone thật để thử. Nói rõ điều này khi báo cáo thay đổi về cảm ứng, âm thanh hoặc mép màn hình.
- Độ khó hiện là ước lượng, chưa hiệu chỉnh bằng học sinh thật.
