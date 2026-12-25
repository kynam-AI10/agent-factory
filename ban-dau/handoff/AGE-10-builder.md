# AGE-10: bàn giao của builder, lượt 1

builder → reviewer: 47/47 ca test xanh, quét repo ra `Sạch` (mã 0). Dòng 9 chờ chủ thử.

## File đã đổi (đều là file mới)

- `tools/quet-rieng-tu/quet.mjs`: lệnh quét, chỉ đọc.
- `tools/quet-rieng-tu/kiem.mjs`: bài test, dữ liệu trong bộ nhớ.
- `tools/quet-rieng-tu/README.md`: cách dùng.
- `handoff/AGE-10-builder.md`: file này.

Không sửa `.gitignore`: dòng `*.local.txt` đã có, `git check-ignore` xác nhận `tu-cam.local.txt` bị bỏ qua. Không commit, không cài gói, không tạo `tu-cam.local.txt`.

## Lệnh test và kết quả

```
$ node tools/quet-rieng-tu/kiem.mjs
ĐẠT: 47 ca, 90 dòng dữ liệu mẫu đã kiểm, cho các dòng "Xong khi" 1, 2, 3, 4, 5, 6, 7.
(mã thoát 0)

$ node tools/quet-rieng-tu/quet.mjs .
Lưu ý: chưa có tools/quet-rieng-tu/tu-cam.local.txt, bỏ qua kiểm tên riêng.
Sạch
(mã thoát 0, 0 phát hiện)
```

Cả hai cũng chạy được với `node --permission --allow-fs-read='*'` (Node chặn mọi thao tác ghi), Node v24.15.0.

## Bằng chứng từng dòng "Xong khi"

| Dòng | Bằng chứng |
|---|---|
| 1 | Lệnh chạy trên repo thật không lỗi. Ca "in đúng dạng loại, file:dòng, đoạn đã che" và các ca bỏ qua `.git`, `node_modules`, ảnh, nhị phân |
| 2 | Ca cho đủ 4 tiền tố; `.env`, `.env.local`, `.env.example`, `.ENV`; ngưỡng 19 và 20 ký tự |
| 3 | Ca "bắt được email" và ca không bắt tên ảnh `@2x`, phiên bản gói |
| 4 | 8 ca dạng đường dẫn Windows, macOS, Git Bash; ca không bắt chỗ điền mẫu |
| 5 | Ca hoa thường, chữ có dấu (cả NFD), nguyên từ, BOM và CRLF, thiếu danh sách. Chạy trên repo thật với danh sách giả trong bộ nhớ (hai từ thường `builder`, `reviewer`): 58 phát hiện, `grep -rIiow` cũng ra 58 (đo trước khi thêm README và file này) |
| 6 | Ca soi toàn bộ đầu ra (trừ cột tên loại): không lộ đoạn 5 ký tự nào của khoá, email, giá trị mẫu, kể cả khi nằm trong tên file |
| 7 | Ca `Sạch` mã 0; tổng số mã 1; chưa kiểm hết mã 2. Lệnh thật đã ra mã 0, mã 1 (lần chạy đầu, xem dưới) và mã 2 (thiếu đối số, thư mục không có) |
| 8 | `kiem.mjs` in `ĐẠT` kèm số dòng; chạy được khi Node cấm ghi; `git status` sau khi chạy không có file lạ |
| 9 | Chưa thử, phần của chủ |

## Đã thử thêm

- Lần quét repo đầu tiên ra 2 báo nhầm, do chính dữ liệu "không được bắt" trong bài test viết liền trong code (mã 1):

  ```
  khoá sk- | tools/quet-rieng-tu/kiem.mjs:114 | sk-m********
  khoá sk- | tools/quet-rieng-tu/kiem.mjs:114 | sk-a********
  Tổng số phát hiện: 2
  ```

  Đã sửa bằng cách ghép chuỗi từ nhiều mảnh.
- Đối chiếu `grep` tìm `@`, `Users`, các tiền tố khoá trên repo (trừ `quet.mjs`): chỉ thấy tiền tố đứng một mình, chỗ điền mẫu, chuỗi ghép mảnh, `@2x.png` và số phiên bản gói. Không thấy chỗ sót.
- Gọi lệnh từ thư mục khác với ổ đĩa viết thường: chạy đúng.
- Một dòng dài khoảng 4 MB: quét xong trong 16 ms.

## Chưa thử

- Dòng 9: chủ chưa chạy, và chưa có danh sách tên riêng thật.
- macOS, Linux, Node bản cũ hơn 24.
- Liên kết thật và file thật bị khoá quyền đọc (mới thử bằng hệ file giả).
- Thư mục rất lớn.

## Tự quyết, thẻ không nói (chờ chủ duyệt)

1. Ngưỡng 20 ký tự của `.env*` tính cả dòng `TÊN=giá trị`, không chỉ giá trị. Giá trị trống không báo. Dòng có `export` hoặc đã ghi chú bằng `#` vẫn báo.
2. Độ dài tối thiểu sau tiền tố: 16 ký tự (`AKIA`: 12). `sk-` phải đứng đầu từ.
3. Đoạn che chỉ gồm phần nhạy cảm, không in chữ xung quanh, số dấu sao cố định là 8. Chuỗi ngắn hơn 8 ký tự chỉ giữ một nửa. Đường dẫn máy chỉ in phần tên người dùng đã che. `.env` chỉ in giá trị đã che, không in tên biến.
4. Tên file chứa thông tin riêng cũng bị che khi in, nhưng tên file không được tính là phát hiện.
5. Tên riêng khớp nguyên từ (`_`, `-`, `.` tính là ranh giới). Dạng viết liền bị sót nếu không ghi thêm vào danh sách. Từ `nam` sẽ báo cả chữ "Nam" trong "Việt Nam".
6. Đường dẫn không có gạch chéo cuối vẫn báo. `/Users/` phải viết hoa chữ U. Không kiểm `/home/<tên>/` vì thẻ không nêu.
7. SVG được coi là file ảnh nên bỏ qua, dù là file chữ và có thể chứa đường dẫn.
8. Bỏ qua chính `tu-cam.local.txt`.
9. Mã thoát 2 cho lỗi chạy, file không đọc được, liên kết: không in `Sạch` khi còn mục chưa kiểm.
10. Công cụ không đọc `.gitignore`: file không được đẩy lên (ví dụ `.env`) vẫn bị quét và có thể làm mã thoát là 1.

## Báo nhầm có thể gặp

- Email công khai cố ý để lại (ví dụ địa chỉ noreply, địa chỉ `git@` của SSH) vẫn bị báo, chưa có danh sách cho phép.
- Tên lớp CSS bắt đầu bằng `sk-` và dài từ 16 ký tự sau tiền tố sẽ bị báo là khoá.

## Để thấy bản mới

Không có server. Chạy lại lệnh là dùng bản mới nhất.
