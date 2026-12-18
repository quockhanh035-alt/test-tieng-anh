---
name: them-cau-hoi
description: Thêm câu hỏi mới vào bài test, gồm soạn, duyệt đề kín, sửa, kiểm tra. Dùng khi thầy muốn thêm câu hoặc thêm dạng bài đã có.
---
Yêu cầu: $ARGUMENTS

1. Chưa rõ thì tự chọn: 20 câu, chia đều các bậc, ưu tiên bậc và kỹ năng đang ít câu nhất (xem `python3 kiem-tra/cau-hoi.py`). Nói lựa chọn đó với thầy.
2. Giao `soan-cau-hoi`, ghi rõ số câu, bậc, kỹ năng, chủ điểm.
3. Giao `duyet-cau-hoi` một phiên MỚI, chỉ đưa khoảng số câu. Không đưa đáp án hay lời giải thích của người soạn.
4. Câu bị trả về: giao lại `soan-cau-hoi` kèm lý do, rồi duyệt lại riêng các câu đó. Tối đa 2 vòng; câu vẫn chưa đạt thì bỏ nếu chưa từng đưa lên mạng.
5. Câu đã đạt: chấm bậc bằng `/soat-hoc-thuat <khoảng câu>`, mỗi câu hai `giam-khao-cefr`.
6. `python3 xay.py && python3 kiem-tra/tat-ca.py nhanh`.
7. Cho thầy xem bảng câu mới (đề, đáp án đúng, bậc) và hỏi đồng ý trước khi chạy `/dua-len-mang`.
