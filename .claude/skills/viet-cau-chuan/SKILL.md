---
name: viet-cau-chuan
description: Quy tắc viết câu hỏi có cơ sở nghiên cứu, cho 8 dạng bài của app, kèm lỗi thật của người Việt để làm đáp án sai. Đọc trước khi soạn, sửa hoặc duyệt câu hỏi.
---
# Viết câu hỏi đúng chuẩn

Dựa trên bộ quy tắc Haladyna, Downing, Rodriguez (2002), chỉnh cho bài test ngôn ngữ ngắn trên điện thoại.

## Trước khi viết: ghi một dòng
`Câu này đo: ... | Người chưa tới bậc sẽ chọn: ... vì ...`
Không điền được vế sau thì chưa viết.

## Quy tắc chung
1. Mỗi câu đo **một** điều. Người sai phải sai vì thiếu điều đó, không phải vì từ lạ khác trong đề.
2. Từ trong đề dễ hơn điều đang đo ít nhất nửa bậc. Câu ngữ pháp A2 chỉ dùng từ A1, A2.
3. Một đáp án đúng. Thử thay từng đáp án sai vào và cố **bào chữa** cho nó: văn nói, Anh Mỹ, ngữ cảnh khác. Bào chữa được thì sửa đề.
4. Đề phải có manh mối bắt buộc (mốc thời gian, quan hệ nhân quả) để loại đáp án khác. Không có manh mối thì thì nào cũng đúng.
5. Đáp án cùng loại từ, cùng độ dài, cùng giọng. Không lộ bằng a/an, số nhiều, lặp từ.
6. Đáp án sai phải có người chọn. Hai đáp án sai hay tốt hơn ba đáp án có một cái vô lý: phân tích gộp 80 năm nghiên cứu (Rodriguez, 2005) cho thấy ba lựa chọn là đủ. App đang cần đúng bốn, nên cái thứ tư vẫn phải là lỗi có thật.
7. Tránh "không", "ngoại trừ" trong đề, tránh đánh đố, tránh kiến thức ngoài tiếng Anh.

## Theo dạng
- `gap` ngữ pháp: đáp án sai là dạng khác của cùng động từ, hoặc cấu trúc người Việt hay dịch ra.
- `gap` từ vựng: đáp án sai cùng trường nghĩa hoặc hay nhầm. Phải sai vì **nghĩa hoặc kết hợp từ**, không phải vì ngữ pháp.
- `q` đọc, nghe: che bài, nếu vẫn đoán được thì hỏng. Đáp án đúng diễn đạt lại ý, không chép chữ. Đáp án sai dùng chữ có trong bài nhưng sai ý.
- `ord`, `dic`: liệt kê mọi thứ tự đúng, nhất là trạng từ thời gian và địa điểm. App cho dùng bất kỳ số mảnh nào, kể cả bỏ bớt, nên phải thử **từng từ thừa**: có ghép ra câu đúng khác khớp nghĩa tiếng Việt không? Ví dụ đã hỏng thật: đề "sẽ xây xong cầu đến tháng Sáu" có từ thừa *finish*, học sinh xếp "they will finish the bridge by June" là đúng mà bị chấm sai. Từ thừa an toàn là dạng sai chắc chắn (*finishing*, *must to*).
- `drag`: hai chỗ trống không được đổi chỗ cho nhau.
- `mat`: 5 cặp cùng loại từ; không cặp nào ghép chéo được; biết 4 cặp là tự ra cặp thứ 5, nên dạng này yếu, đừng dùng để đo ranh giới bậc.
- `err`: đúng một chỗ sai, phần còn lại chuẩn tuyệt đối; chỗ sai phải sai trong cả Anh Anh và Anh Mỹ. Học sinh chỉ chạm, không gõ: nếu sửa một từ KHÁC cũng ra câu đúng tự nhiên thì câu hỏng (ví dụ *Hardly ... than*: sửa Hardly hay than đều được).

## Lỗi thật của người Việt (dùng làm đáp án sai)
Tiếng Việt không chia động từ, không có mạo từ, không có đuôi số nhiều. Các nghiên cứu về người Việt lặp lại cùng nhóm lỗi:
- Bỏ hoặc thừa *to be*: "She teacher", "I am agree", "He is work".
- Để nguyên động từ: "Yesterday I go", "She like".
- Thiếu hoặc thừa mạo từ; thiếu -s: "two book", "I have car".
- Dùng hai từ nối: "Although..., but...", "Because..., so...".
- Lẫn bị động và chủ động, -ed và -ing: "I am boring".
- Giới từ dịch thẳng: "married with", "depend in", "in the Monday".
- Câu hỏi không đảo: "Where you live?"; câu tường thuật vẫn đảo: "asked me where did I live".
- Kết hợp từ dịch thẳng: "do a mistake", "open the light", "learn a lesson" theo nghĩa "dự một buổi học".
- Nghe: mất âm cuối, nên hay nhầm số nhiều, quá khứ, và cặp từ khác nhau ở âm cuối.

Thầy Khánh biết lỗi học sinh hơn mọi bài báo. Không chắc một lỗi có phổ biến không thì ghi vào báo cáo để hỏi thầy.

## Tự soát trước khi nộp
`python3 cong-cu/doi-chieu-cefr.py <khoảng câu>`, rồi đọc to từng câu. Câu nào tự thấy gượng thì bỏ.
