---
name: soat-hoc-thuat
description: Soát học thuật cả ngân hàng câu hỏi hoặc một khoảng câu, không cần dữ liệu học sinh - máy đối chiếu CEFR, hội đồng giám khảo chấm kín, sửa, soát lại. Dùng trước mỗi lần phát hành lớn hoặc khi thầy hỏi "đề đã chuẩn chưa".
---
Phạm vi: $ARGUMENTS (trống là cả ngân hàng)

1. `python3 kiem-tra/cau-hoi.py` và `python3 cong-cu/doi-chieu-cefr.py`.
2. `node cong-cu/phieu-giam-khao.js tao kiem-tra/soat/<ngày> [khoảng] 4`. Hỏi thầy trước vì tốn nhiều token. Giao 4 phiên `duyet-cau-hoi` mới, việc B, mỗi phiên một phiếu, chỉ cho biết đường dẫn phiếu và chỗ ghi kết quả.
3. `node cong-cu/phieu-giam-khao.js gop kiem-tra/soat/<ngày>`.
4. Trưởng nhóm tự đọc TỪNG câu bị nêu. Giám khảo hay bắt lỗi oan. Chia ba nhóm: lỗi chắc chắn, đáng hỏi thầy, bắt oan.
5. Lỗi chắc chắn: trưởng nhóm sửa tại chỗ. Duyệt lại riêng các câu đó bằng `duyet-cau-hoi`, việc A, phiên mới.
6. Cập nhật `hoc-thuat/bao-cao-soat.md`: ngày, số câu soát, số lỗi, đã sửa gì, còn gì chưa biết.
7. Thầy quyết mọi chuyện tiếng Anh còn tranh cãi. Thầy đồng ý rồi mới `/dua-len-mang`.
