# quet-rieng-tu

Quét một thư mục tìm khoá bí mật, email, đường dẫn máy và tên riêng trước khi đẩy repo công khai. Cần Node, không cài gói.

```
node tools/quet-rieng-tu/quet.mjs .     # chạy ở gốc repo
node tools/quet-rieng-tu/kiem.mjs       # bài test
```

Kiểm tên riêng: tạo `tools/quet-rieng-tu/tu-cam.local.txt`, lưu UTF-8, mỗi dòng một từ (không đưa lên repo). Khớp nguyên từ: dạng viết liền (họ tên dính nhau, tên tài khoản) phải ghi thêm dòng riêng.

Mã thoát: `0` sạch, `1` có phát hiện, `2` không chạy được hoặc còn mục chưa kiểm.

Không kiểm: `.git`, `node_modules`, ảnh (kể cả SVG), file nhị phân (kể cả PDF, DOCX, XLSX), tên file, lịch sử git.
`Sạch` chỉ nghĩa là không thấy các dạng trên, không thay cho việc soát bằng mắt những phần này.
