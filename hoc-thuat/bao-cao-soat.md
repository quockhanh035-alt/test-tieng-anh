# Báo cáo soát học thuật

## 18/12/2026: cả 340 câu, chưa có học sinh làm

**Cách làm.** Máy đối chiếu từ vựng và ngữ pháp với CEFR-J. Bốn giám khảo AI làm đề kín, phiếu xáo trộn, mỗi câu hai người chấm (680 lượt). Câu sửa xong có người duyệt khác làm đề kín lại.

**Nội dung câu hỏi**
- Đáp án: giám khảo làm khớp gần như toàn bộ. 10 chỗ lệch đều do giám khảo ghi thêm từ mở đầu.
- Từ trong đề khó hơn bậc đang đo: 7/340 câu, đều là từ quen với người Việt (helmet, motorbike, laptop...), giữ nguyên.
- Đã sửa 21 câu. Lỗi nặng nhất: câu sắp xếp có từ thừa ghép thành câu đúng khác, và câu tìm lỗi có hai chỗ sửa được, khiến học sinh làm đúng bị chấm sai. Bốn giám khảo bỏ sót phần lớn lỗi này; chỉ người duyệt thử từng từ thừa mới thấy. Chi tiết: lịch sử git của `nguon/ngan-hang-cau-hoi.js`.

**Độ khó (chênh so với nhãn, tính bằng bậc)**
| Bậc ghi | Giám khảo AI, mọi câu | CEFR-J, từ vựng (50 câu) | CEFR-J, ngữ pháp (81 câu) |
|---|---|---|---|
| A1 | +0,05 | +0,2 | +0,1 |
| A2 | -0,32 | -0,75 | -0,5 |
| B1 | -0,44 | -0,6 | -0,5 |
| B2 | -0,60 | -0,9 | -0,2 |
| C1 | -0,67 | -0,1 | -1,0 |

Dấu trừ: câu dễ hơn nhãn, nên app dễ báo bậc **cao hơn** thực tế. Hai nguồn cùng chiều nhưng không chắc về độ lớn: CEFR-J ghi lúc người học bắt đầu gặp nên vốn thấp hơn; giám khảo AI giống nhau bất thường (tương quan 0,99).

**Mô phỏng bài 25 câu, tỉ lệ đúng bậc (giả định độ phân biệt 1,6)**
| Sự thật | Giữ nhãn cũ | Sửa nửa độ lệch | Sửa hết |
|---|---|---|---|
| Giám khảo đúng | 64% | 75% | 79% |
| Ở giữa | 75% | 78% | 71% |
| Nhãn cũ đúng | 79% | 72% | 56% |

**Giả định yếu khác.** Bộ chấm coi mọi câu phân biệt giỏi yếu rất sắc (1,9). Nếu thực tế chỉ là 1,0 thì bài 25 câu đúng bậc khoảng 68% thay vì 81%. Không có cách nào kiểm tra điều này mà không có người thật làm.

**Trang kết quả.** Bỏ câu "Bạn đã tiến bộ" vì bài test chưa đo được tiến bộ. Thêm "Kết quả tham khảo, có thể lệch một bậc".

**Chưa biết.** Độ khó thật, độ phân biệt thật, câu nghe chỉ được soát qua lời thoại chứ chưa nghe lại file âm thanh.

## 18/12/2026, lần hai: xếp lại bậc theo quy tắc của thầy

Thầy chấm kín 24 câu: ở B2, C1 thấy dễ hơn nhãn khoảng nửa bậc (giống giám khảo AI), ở A1, A2 thấy khó hơn hơn một bậc. Sau đó thầy chọn cách xếp theo thành phần chính của câu thay cho chấm cảm nhận.

- 99/340 câu đổi bậc: 93 câu xuống, 6 câu lên, không câu nào đổi quá một bậc. Chữ trong câu không đổi.
- Mô phỏng 25 câu (độ phân biệt 1,6): nếu quy tắc mới đúng, chấm bằng nhãn cũ đúng bậc 67%, nhãn mới 79%. Nếu nhãn cũ mới là đúng thì ngược lại: 79% và 60%.
- Nhãn mới tương quan 0,85 với 24 điểm thầy chấm (nhãn cũ 0,84), nhưng thấp hơn thầy trung bình nửa bậc, chủ yếu ở A1, A2.
- Câu nghe và chuyện "phải suy ra ý" do hai AI phân loại độc lập, khớp 76/80 và 69/70. Cao bất thường, không thay được người.
- Mã kết quả cũ khi đọc lại sẽ được chấm theo nhãn mới, nên có thể ra bậc khác lúc học sinh làm.
