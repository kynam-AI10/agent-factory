# AGE-10: Công cụ quét thông tin riêng trước khi đẩy repo công khai

**Người chịu trách nhiệm:** chủ. Agent chỉ thực thi.
**Trạng thái thẻ:** chờ chủ duyệt một lần rồi mới giao builder.

## Ngữ cảnh

Repo nộp bài là công khai. Trước khi đẩy lên phải chắc không lọt khoá bí mật, email, đường dẫn máy hay tên riêng. Hiện chủ soát bằng mắt, dễ sót và tốn công mỗi lần đẩy.

## Mục tiêu

Một lệnh quét cả thư mục, in ra chỗ nào có thông tin riêng. Chủ chạy trước mỗi lần đẩy repo công khai.

## Phạm vi

* Được sửa: `tools/quet-rieng-tu/` và `handoff/`.
* Không đụng: mọi thư mục khác của repo. Không mở, không in file `.env*`.

## Quy ước

* Node thuần, không cài gói nào.
* Cách chạy: `node tools/quet-rieng-tu/quet.mjs <thư mục>`.
* Bỏ qua `.git`, `node_modules`, file ảnh và file nhị phân.
* Danh sách tên riêng đọc từ `tools/quet-rieng-tu/tu-cam.local.txt`, mỗi dòng một từ. File này không đưa lên repo (thêm vào `.gitignore`). Không có file thì bỏ qua loại kiểm này và nói rõ.
* Thông báo bằng tiếng Việt.
* Bài test không ghi file nào ra đĩa: dữ liệu mẫu dựng trong bộ nhớ, để reviewer chạy lại được ở chế độ chỉ đọc.
* Chuỗi khoá mẫu trong bài test phải ghép từ nhiều mảnh lúc chạy, không viết liền trong code, để repo công khai không chứa chuỗi trông như khoá thật.

## Đầu ra

* `tools/quet-rieng-tu/quet.mjs`: lệnh quét.
* `tools/quet-rieng-tu/kiem.mjs`: bài test.
* `tools/quet-rieng-tu/README.md`: cách dùng, dưới 20 dòng.
* `handoff/<mã thẻ>-builder.md`: file bàn giao cho reviewer.

## Xong khi

1. `node tools/quet-rieng-tu/quet.mjs .` chạy hết không lỗi. Mỗi phát hiện in một dòng: loại, `file:dòng`, đoạn đã che.
2. Bắt được khoá bí mật dạng hay gặp: tiền tố `sk-`, `lin_api_`, `ghp_`, `AKIA`, và dòng `TÊN_BIẾN=giá trị` dài từ 20 ký tự trong file tên `.env*`.
3. Bắt được địa chỉ email.
4. Bắt được đường dẫn máy có tên người dùng, dạng `C:\Users\<tên>\` và `/Users/<tên>/`.
5. Bắt được từ trong danh sách tên riêng, không phân biệt hoa thường.
6. Không bao giờ in nguyên văn khoá: chỉ 4 ký tự đầu, phần sau thay bằng dấu sao.
7. Không có phát hiện: in `Sạch`, mã thoát 0. Có phát hiện: in tổng số, mã thoát 1.
8. `node tools/quet-rieng-tu/kiem.mjs` in `ĐẠT` kèm số dòng đã kiểm, có ít nhất một ca cho mỗi dòng 2 đến 7, và không tạo file nào.
9. Chủ kiểm: chạy lệnh trên chính repo này, kết quả không sót thứ chủ biết là có, không báo nhầm quá nhiều.

## Bước kế

builder làm → reviewer soát (tối đa 3 lượt) → chủ bấm thử dòng 9 → chủ đưa vào dùng, đóng thẻ.

## Bình luận trên thẻ (23/12/2026)

Ghi chú trước khi chạy (23/12): file `.gitignore` ở gốc repo đã có sẵn dòng `*.local.txt`. Builder không cần sửa `.gitignore`, chỉ làm trong `tools/quet-rieng-tu/` và `handoff/`. Chủ đã đọc và duyệt thẻ này ngày 23/12.
