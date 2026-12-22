---
name: them-cau-hoi
description: Thêm câu hỏi mới vào bài test, gồm soạn, duyệt đề kín, sửa, kiểm tra. Dùng khi thầy muốn thêm câu hoặc thêm dạng bài đã có.
---
Yêu cầu: $ARGUMENTS

Luôn là làn vừa. Trưởng nhóm tự soạn, người soát là agent riêng.

1. Chưa rõ thì tự chọn: 20 câu, ưu tiên bậc và kỹ năng đang ít câu nhất (`python3 kiem-tra/cau-hoi.py`). Nói lựa chọn đó với thầy.
2. Đọc `bai-hoc/cham-diem.md`, `chuan-cefr`, `viet-cau-chuan`, và chú thích đầu `nguon/ngan-hang-cau-hoi.js`. Soạn theo phần "Cách soạn" ở dưới.
3. Giao `duyet-cau-hoi`, việc A, một phiên MỚI, chỉ đưa khoảng số câu. Không đưa đáp án hay lời giải thích của mình.
4. Câu bị trả về: sửa rồi nhờ duyệt lại riêng các câu đó. Tối đa 2 vòng; vẫn chưa đạt thì bỏ nếu chưa từng đưa lên mạng.
5. Bậc: đặt theo máy đối chiếu CEFR và ý kiến người duyệt. Muốn hội đồng giám khảo chấm (`/soat-hoc-thuat`) thì cần nhiều agent, hỏi thầy trước.
6. `python3 kiem-tra/chay-nhanh.py lien-quan`.
7. Cho thầy xem bảng câu mới (đề, đáp án đúng, bậc) và hỏi đồng ý trước khi lên link: câu đã lên thì không xóa được.

## Cách soạn
1. Xem các câu cùng bậc, cùng chủ điểm đã có để không trùng ý, không trùng ngữ cảnh.
2. Với mỗi câu, ghi trước một dòng trong báo cáo: câu đo điều gì, người chưa tới bậc sẽ chọn đáp án nào và vì sao. Tra bậc của từ và ngữ pháp bằng `python3 cong-cu/doi-chieu-cefr.py --tu ...` và `--np ...`, không đoán.
3. Thêm câu vào CUỐI mảng `BANK`. Số câu = vị trí trong mảng, bắt đầu từ 0.
4. Câu điền từ: thêm nghĩa vào `VI`. Chủ điểm ngữ pháp mới: thêm một mẹo ngắn vào `TIP`. Cả hai ở `nguon/nghia-va-meo.js`.
5. Câu nghe: mỗi dòng lời thoại bắt đầu bằng `W: ` (nữ) hoặc `M: ` (nam). Chạy `python3 cong-cu/tao-am-thanh.py thieu`, xem phần "nghe" có khớp phần "viết" không.
6. Chạy `python3 xay.py && python3 kiem-tra/cau-hoi.py && python3 cong-cu/doi-chieu-cefr.py <khoảng câu>`. Sửa hết lỗi; cảnh báo CEFR nào giữ lại thì giải thích.

Dạng và cách viết ô đáp án
- `gap`: đề có đúng một `___`; 4 đáp án. `q`: 4 đáp án; ô thứ 8 là bài đọc hoặc lời thoại. `pic`: 4 biểu tượng.
- `ord`, `dic`: `[[từ theo đúng thứ tự],[từ thừa],[cả câu khác cũng đúng, viết thường]]`; từ cho sẵn ở đầu thì thêm `|Từ` vào cuối đề. `drag`: `[[từ đúng theo thứ tự chỗ trống],[từ thừa]]`.
- `mat`: 5 cặp. `err`: đề có `[từ sai]`, đáp án `["từ sửa"]`, ô thứ 8 là giải thích tiếng Việt một câu.

Tiêu chuẩn
- Chỉ MỘT đáp án đúng trong mọi cách hiểu hợp lý. Câu sắp xếp chỉ có một thứ tự đúng, nếu có hai thì đổi câu.
- Mỗi đáp án sai là một lỗi người Việt hay mắc thật. Không có đáp án vô lý cho đủ số.
- Đáp án đúng không dài hơn hẳn. Không lộ đáp án nhờ lặp từ trong đề.
- Câu đọc, nghe phải trả lời từ bài, không phải từ hiểu biết chung.
- Từ trong đề không khó hơn bậc đang đo. Tiếng Anh tự nhiên, thống nhất kiểu Anh.
- Đáp án tối đa 44 ký tự, bài đọc tối đa 230 ký tự.
- Không chép câu từ sách, đề thi, Duolingo. Tránh chính trị, tôn giáo, thương hiệu, số liệu sẽ lỗi thời.

Báo lại: khoảng số câu đã thêm, bảng số câu theo bậc và dạng, và câu nào bạn chưa chắc.
