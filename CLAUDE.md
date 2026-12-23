# Cách phiên Claude Code của chủ chạy một vòng việc

File này dành cho phiên chính, nơi chủ gõ lệnh. Quy trình đầy đủ xem `workflow.png`. Hồ sơ hai agent ở `agents/`.

## Khi chủ gõ "chạy thẻ <mã thẻ>"

1. Đọc thẻ trên Linear. Thẻ chưa ở cột Todo hoặc chưa có dòng "Xong khi" thì dừng, báo chủ.
2. Chép nguyên văn nội dung thẻ vào `briefs/<mã thẻ>.md`, để builder và reviewer cùng đọc một bản. Kéo thẻ sang "In Progress".
3. Gọi agent `builder`: làm theo `briefs/<mã thẻ>.md`, viết `handoff/<mã thẻ>-builder.md`.
4. Builder báo test xanh: kéo thẻ sang "Chờ soát". Gọi `reviewer` bằng lệnh ở mục dưới. Lưu câu trả lời vào `handoff/<mã thẻ>-reviewer-luot-<n>.md`.
5. Reviewer kết luận `CHƯA ĐẠT`: kéo thẻ về "In Progress", giao lại builder kèm file kết luận đó. Quay về bước 3. Tối đa 3 lượt.
6. Reviewer kết luận `ĐẠT`: kéo thẻ sang "Chờ chủ thử", dừng, báo chủ cần thử dòng nào (các dòng ghi "Chủ kiểm") và builder đã tự quyết những gì.
7. Hết 3 lượt vẫn chưa đạt: dừng, báo chủ kẹt ở dòng "Xong khi" nào và vì sao.
8. Chủ thử thấy chưa đạt và gõ "trả thẻ <mã thẻ>: <lỗi>": kéo thẻ về "In Progress", ghi lời chủ vào `handoff/<mã thẻ>-chu-tra.md`, giao lại builder kèm file đó. Quay về bước 3, đếm lượt lại từ 1.

Một lượt là một lần reviewer soát. Lần soát đầu tiên là lượt 1.

Mỗi lần chuyển việc, in một dòng và ghi đúng dòng đó thành bình luận trên thẻ:
`<từ ai> → <cho ai>: <kết quả>`

Phiên chính không tự sửa code và không tự kết luận đạt. Nó chỉ chuyển việc.

## Lệnh gọi reviewer

Chạy ở gốc repo:

```
codex exec -s read-only -m gpt-6.1-sol -c model_reasoning_effort="high" "Đọc agents/reviewer.md rồi làm theo. Thẻ việc: briefs/<mã thẻ>.md. File bàn giao: handoff/<mã thẻ>-builder.md. Đây là lượt soát thứ <n>."
```

Chế độ `read-only` cho reviewer chạy lệnh test nhưng không tạo và không sửa được file.

## Việc phải dừng hỏi chủ

Tiền, khoá bí mật, gửi ra bên ngoài, xoá dữ liệu, đẩy code lên GitHub.

## Không đưa lên Linear và không ghi vào repo

Khoá bí mật, email, tên riêng, đường dẫn máy có tên người dùng.
