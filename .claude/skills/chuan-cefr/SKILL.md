---
name: chuan-cefr
description: Chuẩn CEFR dùng chung cho mọi việc học thuật của bài test - bậc A1 đến C1 nghĩa là gì, tra bậc từ vựng và ngữ pháp ở đâu, khi các nguồn cãi nhau thì theo ai. Đọc trước khi soạn, duyệt, chấm bậc hoặc phân tích câu hỏi.
---
# Chuẩn CEFR của bài test

## Thang số
Bậc ghi 1=A1, 2=A2, 3=B1, 4=B2, 5=C1. Độ khó của câu = bậc + chỉnh (từ -1 đến 1).
Câu có độ khó 3,0 nghĩa là: **người vừa chạm B1 làm đúng khoảng 2/3 số lần**. Mốc 2/3 là mốc thường dùng khi đặt điểm cắt theo cách "bookmark", và gần khớp với `CUT` (khoảng 64% ở câu trắc nghiệm) trong `nguon/cham-diem.js`.

## Mỗi bậc làm được gì (tóm lại bằng lời của mình từ CEFR 2001 và Companion Volume 2020)
| Bậc | Đọc, nghe | Ngôn ngữ thường đã vững |
|---|---|---|
| A1 | Từ, câu rất ngắn, nói chậm, chuyện bản thân | to be, hiện tại đơn, there is/are, can, đại từ, số nhiều |
| A2 | Tin nhắn, biển báo, chuyện hằng ngày có nội dung đoán trước được | quá khứ đơn, hiện tại tiếp diễn, so sánh, be going to, have to |
| B1 | Ý chính của bài rõ ràng về việc quen thuộc | hiện tại hoàn thành, điều kiện 1 và 2, bị động cơ bản, mệnh đề quan hệ, used to |
| B2 | Lập luận, thái độ người viết, bài về chủ đề trừu tượng | điều kiện 3, quá khứ hoàn thành, tường thuật, must have + V3, wish |
| C1 | Hàm ý, giọng điệu, bài dài và khó | đảo ngữ, câu nhấn mạnh, mệnh đề phân từ, kết hợp từ và sắc thái |

CEFR mô tả **người học làm được gì**, không phải danh sách ngữ pháp. Danh sách ngữ pháp và từ là do các dự án khác gắn vào. Vì vậy "câu này là B1 vì có hiện tại hoàn thành" là lập luận yếu: phải hỏi câu này BẮT người làm phải biết gì.

## Tra bằng máy, đừng nhớ theo cảm giác
```
python3 cong-cu/doi-chieu-cefr.py              # soát cả ngân hàng, in câu đáng xem lại
python3 cong-cu/doi-chieu-cefr.py --tu reluctant afford   # tra bậc của từ
python3 cong-cu/doi-chieu-cefr.py --np "past perfect"     # tra bậc của điểm ngữ pháp
python3 cong-cu/doi-chieu-cefr.py 340-352      # soát riêng câu mới
```
Dữ liệu: CEFR-J Wordlist 1.5 (A1 đến B2), Octanove (C1, C2), CEFR-J Grammar Profile. Nguồn ở `hoc-thuat/du-lieu/NGUON.md`.

## Khi nguồn và cảm giác khác nhau
- Từ điển bậc chỉ xếp **từ**, không xếp **nghĩa**. "put up with" gồm ba từ A1 nhưng cụm là B2. Cụm từ, thành ngữ, kết hợp từ: xếp theo cụm, ghi rõ máy không tra được.
- CEFR-J dựng từ sách giáo khoa và dữ liệu người học châu Á, thường xếp ngữ pháp **sớm** hơn mức người học dùng vững. Lệch một bậc là bình thường. Lệch hai bậc trở lên mới phải giải thích.
- Bậc của ngữ pháp là lúc người học **bắt đầu gặp**. Câu hỏi ép phân biệt với đáp án gần giống thì khó hơn câu chỉ cần nhận ra.
- Không rõ thì ghi "không rõ" kèm hai bậc có thể. Không bịa nguồn. Không nói "theo English Profile" nếu chưa thật sự tra.

Danh sách tài liệu gốc: `hoc-thuat/tai-lieu-tham-khao.md`.
