---
name: uoc-do-kho
description: Cách ước lượng độ khó câu hỏi khi chưa có dữ liệu học sinh - hội đồng giám khảo chấm kín, so với từ điển CEFR, gộp điểm, và giới hạn được phép nói. Dùng khi đặt hoặc soát cột độ khó.
---
# Ước lượng độ khó khi chưa có học sinh làm

## Nghiên cứu cho phép tin tới đâu
- AI chấm độ khó **có tín hiệu thật**: một nghiên cứu 2026 trên toán tiểu học thấy tương quan từ vừa tới mạnh, so từng cặp tốt hơn chấm thẳng điểm (arXiv 2605.18562).
- Nhưng **không chính xác tới từng câu**: LanguageCert (2026) cho AI đóng vai thí sinh làm 30 câu đọc B1 đến C2 rồi so với 671 thí sinh thật. Điểm trung bình cả bài gần trùng (0,55 so với 0,57), còn từng câu có câu lệch tới 0,46. Nhóm tác giả chỉ khuyên dùng để sàng lọc trước.
- Chuyên gia là người cũng chấm không đều: có nghiên cứu thấy trung bình cả nhóm gần như không khớp độ khó thật. Vì thế cần nhiều giám khảo độc lập, không tin một người.

Hệ quả: dùng cách này để **bắt câu đặt sai bậc** và **canh cả bộ không bị lệch**, không dùng để chỉnh số lẻ từng câu.

## Quy trình (theo cách "basket" trong sổ tay của Hội đồng Châu Âu, có làm kín)
1. `node cong-cu/phieu-giam-khao.js tao <thư mục> [khoảng câu] [số giám khảo]`: câu được xáo, đổi sang mã K001..., giấu số câu vì số câu lộ bậc. Mỗi câu hai giám khảo.
2. Mỗi giám khảo là một phiên `duyet-cau-hoi` (việc B) MỚI, chỉ nhận phiếu của mình. Không cho xem file `khoa.json`, ngân hàng, hay phiếu người khác.
3. Câu hỏi đặt cho giám khảo: "Người học vừa chạm bậc nào thì làm đúng câu này khoảng 2 trong 3 lần?" Ghi số từ 0,5 đến 6,0, ví dụ 3,2.
4. `node cong-cu/phieu-giam-khao.js gop <thư mục>`: so đáp án, đo hai giám khảo lệch nhau bao nhiêu, so với bậc đang ghi.

## Quyết định
| Tình huống | Làm gì |
|---|---|
| Hai giám khảo cùng lệch từ 0,7 trở lên so với bậc đang ghi, cùng chiều | Đổi độ khó, tối đa 0,6 mỗi lần |
| Hai giám khảo lệch nhau từ 1,0 trở lên | Câu mơ hồ: đọc lại nội dung trước, chưa đổi số |
| Giám khảo trả lời khác đáp án hoặc nêu đáp án thứ hai | Xử lý như câu hỏng, không phải chuyện độ khó |
| Trung bình cả bộ lệch từ 0,25 trở lên | Báo trưởng nhóm: có thể cả bộ lệch, đừng sửa lẻ |
| Còn lại | Giữ nguyên |

Cả bộ lệch mà chưa có học sinh thật: đối chiếu thêm nguồn do người lập (CEFR-J), mô phỏng cả trường hợp giám khảo đúng lẫn nhãn cũ đúng, rồi chọn mức sửa có kết quả xấu nhất ít xấu nhất.

Không đổi bậc chỉ để hết cảnh báo. Các giám khảo AI có thể **cùng sai giống nhau**. Lần soát 18/12/2026 hai giám khảo khớp nhau tới 0,99, cao bất thường so với người thật, nên hai phiếu khớp nhau không phải là hai bằng chứng hoàn toàn độc lập. Nói rõ điều này trong mọi báo cáo.
