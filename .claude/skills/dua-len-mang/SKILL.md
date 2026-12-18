---
name: dua-len-mang
description: Kiểm tra lần cuối và đưa bản mới của bài test lên link học sinh. Chỉ dùng khi thầy đã đồng ý, hoặc khi vá lỗi chặn học sinh.
---
1. `git pull --rebase`, rồi `python3 xay.py`.
2. `python3 kiem-tra/tat-ca.py` (đủ). Hỏng bất kỳ mục nào thì dừng, không đưa lên.
3. Nếu chưa có ai soát: giao `kiem-thu`.
4. `git status` và xem từng file: không có tên học sinh, mật khẩu, file tạm.
5. Commit bằng một câu tiếng Việt nói học sinh sẽ thấy gì khác. Đẩy lên `main`. GitHub tự cập nhật link sau 1 đến 2 phút.
6. Chờ cập nhật xong, mở link thật, làm thử 3 câu trong đó có một câu nghe.
7. Báo thầy: link, có gì mới, điều gì chưa thử được. Có lỗi nặng sau khi đưa lên: `git revert` rồi đẩy lại ngay.
