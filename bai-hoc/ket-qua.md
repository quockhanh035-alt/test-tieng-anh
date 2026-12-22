# Trang kết quả và lộ trình

Đọc trước khi sửa: `08-ket-qua.js`, `08-thang-do.js`, `08b-chi-tiet.js`, `cau-hinh.js`. Bài học mới thêm vào cuối, một dòng, ghi ngày nếu là lời thầy dặn. Dòng nào bị thay thì sửa tại chỗ, đừng để hai dòng trái nhau.

- Trang kết quả có bốn màn trong `reveal()`: `#r1` trình độ; `#r2` thang đo và bộ lọc CEFR, IELTS, TOEIC, APTIS, VSTEP (mỗi thang một kiểu biểu đồ, một bảng màu, vẽ trong `08-thang-do.js`); `#r3` tự chạy chậm từng ý rồi tới lộ trình theo chứng chỉ đã chọn (`LOTRINH` trong `cau-hinh.js`); `#r4` gửi thầy, mở quà, thách đấu. `#r2` và `#r4` phải vừa một màn hình, không cuộn. Phần tử chờ hiện mang lớp `cho`. Thầy không muốn dòng giải thích nào, nên chữ "ước tính" nằm ngay trong hình.
- Hộp quà khóa tới khi học sinh gửi kết quả; chạm lần hai vẫn mở, không giữ học sinh lại. Lớp trang trí (tia sáng, sao) phải có `pointer-events:none`, từng có lần che mất nút Zalo.
- Màn kết quả đầu có nút Share cho thầy Khánh (21/12; nút lưu ảnh ở đây thầy bỏ 22/12): học sinh quen chụp màn hình ở đây rồi gửi luôn, ảnh chụp thì không có mã. Gửi từ đây, quay lại thì về màn đầu, quà đã mở khóa. Nút "Xem báo cáo" phải bấm giữ.
- Trang kết quả: ba ô Đúng, Combo, Thời gian là ba khối màu nổi có chiều sâu, thầy đã bác bản một thẻ trắng phẳng (20/12). Kỹ năng là biểu tượng nhạt, thanh phẳng, chữ đậm.
- Ô Đúng xanh lá, Combo cam, Thời gian vàng. Chữ trên nút vàng phải giữ là chữ trắng viền nâu (thầy chê chữ xanh đen bị tối).
- Thanh kỹ năng: sáu nấc A0 đến C1 (`.nac6`), tô hết nấc của em đó, chỉ ghi bậc đó; bỏ phần nghe thì hàng Nghe để trống, ghi "–". Ảnh kết quả vẽ cùng kiểu nấc, nhưng bỏ hẳn hàng chưa làm.
- Không có dòng chữ nhỏ giải thích ở kết quả và lộ trình (thầy dặn 22/12). Chỗ nào bài test không đo (Nói, Viết) thì tiêu đề tả cái bậc ("Bậc B2 làm được gì?"), không viết như thể đã đo được ở học sinh.
- Chữ ở lộ trình và tấm chi tiết: CHỈ gạch đầu dòng, mỗi gạch một ý, tối đa khoảng 28 chữ cái, vừa một hàng trên máy 360px. Thầy nghiêm cấm đoạn văn câu dài (22/12). Trong `cau-hinh.js` và `LAMDUOC`, dấu `|` tách từng gạch, hàm `gach()` vẽ. `luong.py` canh độ dài.
- Trang kết quả gọi học sinh bằng TÊN, không dùng chữ "bạn" (thầy dặn 20/12), trừ "Rủ bạn bè", "Kết bạn với thầy". Dùng `tenGoi()`: tên dài lấy hai chữ cuối. `luong.py` canh việc này.
- Nhân vật ở thang đo và lộ trình là miếng riêng có bảng tên (`NV()`), nảy cả miếng. Đừng cho nét bên trong SVG tự chạy: từng bị cắt mất mép trên khi nảy.
- Số điểm bay từ thang đo sang lộ trình: đo vị trí khi đã tắt hiệu ứng trồi của màn, đừng bật lại hiệu ứng đó giữa chừng, và chép cả nhịp đập (`ghiNhip`, `noiNhip`). Thiếu một trong ba thì số nhảy một cái lúc cất cánh hoặc hạ cánh. `luong.py` đo từng khung hình.
- Màn thang đo (22/12): thang đang chạy thì nút dưới xám và khóa (`khoaT3`), chạy xong mới sáng; thang nào đã chạy trọn một lần (`DACHIEU`) thì lần sau hiện luôn. Lý do: thầy giữ nút lúc thang đang chạy, iPhone đứng hình. Không tái hiện được trên Chromium; nghi do tiếng leo thang `bac` từ 100 trở lên chưa tính sẵn, nên đã thêm vào danh sách tính sẵn cuối `03-bo-tieng.js`. Thêm tiếng mới cho lúc đang chạy hình thì nhớ tính sẵn.
- Hình đè lên cột màu ở thang đo phải là miếng riêng thêm SAU các miếng `nac` (`tachLop`): vẽ trong SVG gốc thì bị cột che, như khung sáng TOEIC trước 22/12.
- Viền số điểm (`so3` trong `08-thang-do.js`) phải mỏng.
- Glow cột CEFR: thầy thích quầng mềm của bản đầu (`.quang`), không dùng viền trắng dày.
- IELTS từ C1 trở lên chỉ ghi "7.0+": dùng `ielts(g)` để in chữ, `diemIELTS(g)` chỉ để đặt kim.
- Lộ trình: các nấc ở `MOCDO`, chữ từng nấc ở `CANHOC`, đề thi ở `DETHI`, cách ôn ở `CACHON` (đều trong `cau-hinh.js`, thầy duyệt chữ). Chạm vào mục nào thì mở tấm `#dct` (`08b-chi-tiet.js`), ghép từ bài làm của chính em đó. Không dùng AI, không có máy chủ.
- Số giờ ở lộ trình để ước chừng, mỗi nấc "90+ giờ" (`GIONAC`, thầy thấy 100 nghe nhiều quá), thầy không cần số chính xác (21/12).
- Phần IELTS dùng thuật ngữ của kỳ thi (Writing Task 1 Line graph, Task 2 Opinion essay, Speaking Part 1, Skim, Scan): `CANHOC_IELTS`, `CACHON_IELTS`, `MOINGAY_IELTS`. Chứng chỉ khác dùng chữ chung ở `CANHOC`.
- Nút cuối lộ trình (`#t4`): xám, ghi "Xem chi tiết 2/5" tới khi mở hết các mục `.lo [data-ct]`, rồi mới xanh và giữ được (`capNhat`, `conLai`). Chạm lúc còn xám thì mở mục chưa xem kế tiếp. Bộ kiểm tra muốn giữ nút này phải gắn lớp `da` cho các mục trước.
- Rời màn lộ trình là lộ trình được vẽ lại (`het(3)` gọi `loTrinh()`): dấu đã xem phải giữ trong `DAXEM`, không thì nút cuối xám lại và cú thả tay sau khi giữ mở nhầm tấm chi tiết ở màn sau (lỗi thầy gặp 21/12).
- "Nên ôn lại" (`tags().w`) chỉ lấy chủ điểm NGỮ PHÁP học sinh làm sai trong bài, dễ trước, tối đa 4 (thầy dặn 21/12).
- "Bạn làm tốt" (`tags`) chỉ khen chủ đề làm đúng hết và không quá nửa bậc trên sức. `luong.py` kiểm tra bằng 200 bài giả.
- Ô Rủ bạn bè tính mọi cỡ theo khung (`--c`, đơn vị cqh, cqw), nên iPad và máy tính tự to ra.
- Trang kết quả trên máy thấp (dưới 700px): luật riêng nằm CUỐI `giao-dien.css`, đặt lên trên thì bị đè.
