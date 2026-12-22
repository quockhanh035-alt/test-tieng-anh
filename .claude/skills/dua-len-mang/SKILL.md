---
name: dua-len-mang
description: Kiểm tra lần cuối và đưa bản mới của bài test lên link học sinh. Chỉ dùng khi thầy đã đồng ý, hoặc khi vá lỗi chặn học sinh.
---
Link học sinh nằm ở kho `quockhanh035-alt/tuvung-lop`, thư mục `test-trinh-do/`. Cần quyền ghi cả hai kho.

1. `git fetch`, gộp `origin/main` nếu có gì mới.
2. Kiểm tra theo làn. Nhỏ: `python3 kiem-tra/chay-nhanh.py lien-quan`. Vừa, lớn: bộ đủ trên GitHub (xem mục Lệnh trong `CLAUDE.md`), và `kiem-thu` đã cho qua. Hỏng mục nào thì dừng.
3. `git status` và xem từng file: không có tên học sinh, mật khẩu, file tạm.
4. Commit bằng một câu tiếng Việt nói học sinh sẽ thấy gì khác, đẩy lên `main`.
5. Dựng bản học sinh ở một bản sao: ghi `https://quockhanh035-alt.github.io/tuvung-lop/test-trinh-do/` vào `nguon/dia-chi.txt`, `python3 xay.py`, chép `index.html`, `audio-1..5.json`, `og.png` vào `tuvung-lop/test-trinh-do/`. Ghi lại bản đang chạy để còn quay lại. Đẩy lên.
6. Chờ 1 đến 2 phút, mở link thật, làm thử 3 câu, có một câu nghe. Công cụ không giữ được nút thì nói rõ đã thử phần đó ở đâu.
7. Làn nhỏ: giờ mới đọc kết quả bộ đủ trên GitHub. Hỏng thì đưa bản trước lên lại ngay (`git revert`), rồi báo thầy.
8. Cập nhật sổ tay (bản đang chạy, bản để quay lại). Báo thầy: link, có gì mới, điều gì chưa thử được.
