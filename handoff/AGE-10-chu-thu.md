# AGE-10: chủ thử và đóng thẻ (23/12)

chủ → Done: dòng 9 đạt, 10 điều builder tự quyết được giữ, thẻ đóng.

## Vì sao thẻ sang "Chờ chủ thử" dù kết luận lượt 1 ghi CHƯA ĐẠT

Kết luận lượt 1 viết theo luật cũ của reviewer: dòng nào không thử được thì tính chưa đạt. Dòng 9 là dòng "Chủ kiểm", reviewer không thử được, nên cả thẻ thành `CHƯA ĐẠT` dù dòng 1 đến 8 đều đạt.

Luật đã sửa trong `agents/reviewer.md`: dòng "Chủ kiểm" ghi `chờ chủ`, không tính vào kết luận. Theo luật mới, lượt 1 là `ĐẠT`, nên thẻ được kéo sang "Chờ chủ thử".

File `AGE-10-reviewer-luot-1.md` giữ nguyên làm bằng chứng của lần chạy. Chỉ đổi một chỗ ở dòng 15: đường dẫn đầy đủ trên máy thành đường dẫn tính từ gốc repo.

## Dòng 9: chạy lệnh trên chính repo này

Lệnh: `node tools/quet-rieng-tu/quet.mjs .`, có danh sách tên riêng ở `tools/quet-rieng-tu/tu-cam.local.txt`. File danh sách chỉ nằm trên máy, không lên repo. Người chạy lại trên bản tải về sẽ thấy dòng "bỏ qua kiểm tên riêng".

| Lần | Kết quả |
|---|---|
| 1 | 2 phát hiện, mã thoát 1. Cả hai ở `handoff/AGE-10-reviewer-luot-1.md` dòng 15: một đường dẫn máy có chứa tên riêng trong danh sách. Đúng là thứ phải bắt |
| 2, sau khi sửa dòng đó | `Sạch`, mã thoát 0 |
| 3, sau khi thêm README và ảnh | `Sạch`, mã thoát 0 |

- Không sót: tìm lại bằng `grep` các tên riêng, đường dẫn ổ đĩa và địa chỉ email thì chỉ còn một dòng mẫu `C:\Users\<tên>\` trong thẻ việc.
- Không báo nhầm lần nào.
- Phần công cụ không đọc được là ảnh. Năm ảnh trong `screenshots/` được soát bằng mắt: che 8 chỗ có đường dẫn máy hoặc tên riêng, cắt cột thông tin tài khoản ở ảnh 01.

## 10 điều builder tự quyết

Giữ cả 10. Ba điều cần nhớ khi dùng:

- Tên riêng khớp nguyên từ. Dạng viết liền phải ghi thêm một dòng riêng trong danh sách.
- File `.env` vẫn bị quét dù không được đẩy lên, nên mã thoát có thể là 1 vì nó.
- Không kiểm ảnh, PDF, lịch sử git và đường dẫn dạng `/home/<tên>/`.

## Kết luận

Đạt. Thẻ đóng ngày 23/12.
