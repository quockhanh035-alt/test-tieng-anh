---
name: phan-tich-ket-qua
description: Đọc kết quả học sinh, từ Sheet ẩn danh hoặc mã KB thầy dán, để biết ai làm, bỏ dở ở đâu, chỉnh độ khó và tìm lỗ hổng chung. Dùng mỗi tuần, hoặc khi thầy dán mã KB3, KB2, tin nhắn học sinh.
---
1. Sheet ẩn danh: tên và cách mở nằm trong sổ tay. Đọc bằng công cụ Google Sheets, lưu nguyên các cột thành `ma-hoc-sinh/an-danh.csv`. Mã thầy gửi: dán vào `ma-hoc-sinh/<ngày>.txt`. Thư mục này không lên GitHub; kiểm tra bằng `git status`.
2. `node cong-cu/doc-ket-qua.js`. Dưới 30 bài thì tự đọc rồi báo, chưa cần agent, chưa đổi gì.
3. Từ 30 bài: giao `phan-tich`.
4. Có đề nghị đổi: cho thầy xem bảng, thầy đồng ý mới sửa cột độ khó. Đây là làn vừa.
