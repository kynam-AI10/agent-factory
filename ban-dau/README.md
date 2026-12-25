> Bản đầu, chạy ngày 23/12. Giữ lại để đối chiếu. Bản đang dùng ở [README ngoài cùng](../README.md).

# Agent factory đầu tiên: dựng công cụ nhỏ bằng hai agent

Tôi làm một mình và giao phần lớn việc dựng sản phẩm cho AI agent. Repo này là factory đầu tiên của tôi. Tôi viết một thẻ việc, gõ một câu lệnh, một agent làm, một agent khác soát, tôi thử kết quả ở cuối.

| Phần | Nằm ở đâu |
|---|---|
| Việc tôi làm hằng ngày, quy trình đã chọn, bước bị kẹt | File này, mục 1, 2 và 5 |
| Hình quy trình | [`workflow.png`](workflow.png) |
| Sơ đồ tổ chức | [`org-chart.png`](org-chart.png) |
| Brief từng agent | [`agents/builder.md`](agents/builder.md), [`agents/reviewer.md`](agents/reviewer.md) |
| Ảnh một lần chạy thật | [`screenshots/`](screenshots/) |

## 1. Việc tôi đang làm hằng ngày

Agent đọc lại lời tôi gõ trong các phiên làm việc còn hoạt động trong ba tháng gần đây. Có phiên kéo dài từ trước đó, nên tổng cộng là 85 phiên, khoảng 3.400 tin, trải trên 109 ngày có làm việc. Nó xếp nhóm theo từ khoá trong tin. Cột "Số ngày" là số ngày có ít nhất một tin thuộc nhóm đó. Đây là số máy đếm, dùng để so nhóm nào nhiều hơn, không phải số chính xác. Tôi đã bỏ các nhóm việc riêng tư.

**Vòng dựng, soát, sửa** (vai trò: người làm và người soát)

| Nhóm việc | Số ngày | Hiện làm thế nào | Đánh dấu |
|---|---|---|---|
| Hỏi tiến độ, hỏi việc nào đang ở đâu | 77 | Hỏi trong chat, không có bảng chung | Lặp nhiều nhất |
| Kiểm thử, soát lại kết quả | 60 | Tôi tự thử, hoặc nhờ một agent khác soát | Lặp nhiều |
| Báo lỗi, yêu cầu sửa lỗi | 58 | Chụp màn hình, tả lỗi, chờ sửa, thử lại | Lặp nhiều |
| Giao việc cho agent khác, chuyển lời giữa các phiên | 53 | Tôi copy và dán giữa các phiên | Chọn cho factory |
| Nhờ viết câu lệnh để dán sang công cụ khác | 39 | Nhờ viết, copy, dán, báo lại kết quả | Chọn cho factory |

**Dựng sản phẩm** (vai trò: thiết kế sản phẩm, dựng video, phát hành)

| Nhóm việc | Số ngày | Hiện làm thế nào | Đánh dấu |
|---|---|---|---|
| Dựng, sửa video và hình ảnh | 69 | Chat từng bước, xem kết quả rồi góp ý | Lặp nhiều |
| Phát hành, đóng bộ cài, đưa web lên mạng | 44 | Làm theo từng lần, chưa có danh sách cố định | |
| Viết spec, user flow, mockup | 28 | Có skill, chạy theo thứ tự | Đã chạy tốt |

**Nghiên cứu và nội dung** (vai trò: research, viết nội dung)

| Nhóm việc | Số ngày | Hiện làm thế nào | Đánh dấu |
|---|---|---|---|
| Nghiên cứu thị trường, đối thủ, giá | 44 | Có skill, một phần nhờ tiện ích trình duyệt | Đã chạy tốt |
| Viết bài đăng, trang bán hàng, kịch bản | 40 | Chat nhiều vòng sửa | |

**Học và vận hành** (vai trò: trợ lý)

| Nhóm việc | Số ngày | Hiện làm thế nào | Đánh dấu |
|---|---|---|---|
| Cài đặt tài khoản, khoá, công cụ | 64 | Làm tay theo hướng dẫn, chụp màn hình hỏi lại | Lặp nhiều |
| Hỏi để hiểu, nhờ giải thích | 61 | Hỏi trong chat | Lặp nhiều |
| Học và làm bài tập khoá học | 52 | Có skill cho từng bài, vẫn chat nhiều vòng | |
| Lập kế hoạch, lịch tuần | 39 | Có skill lịch tuần; kế hoạch việc thì chat | |

Điều tôi thấy khi nhìn bảng:

- Tôi hỏi "việc này tới đâu rồi" ở 77 trên 109 ngày. Tôi không có một chỗ nào để nhìn toàn cảnh.
- Kiểm thử và báo lỗi đi cùng nhau gần như mỗi ngày có build. Một lỗi thường phải sửa đi sửa lại vài vòng.
- Chuyển lời giữa các phiên và nhờ viết câu lệnh không tạo ra sản phẩm. Đó là công tôi bỏ ra để các phiên khớp nhau.

## 2. Quy trình tôi chọn: dựng một chức năng hoặc công cụ nhỏ

Tôi chọn vòng dựng, soát, sửa vì nó là nơi tôi mất sức nhiều nhất, và nó nằm trong mọi việc dựng sản phẩm khác.

Trước khi tự động hoá, ngày 22/12 tôi chạy quy trình này bằng tay một lần: một phiên làm, một bên soát, lời giữa hai bên phải có người đứng giữa chuyển. Tôi nhờ Skydive (trợ lý điều khiển máy của ChatGPT) đóng vai tôi và quay màn hình lại để xem chỗ nào kẹt. Kết quả: một công cụ nhỏ chạy được sau 27 phút và 3 lượt soát. Ba điều rút ra đã ghi thành mục "Bài học" trong brief của hai agent:

- Người làm báo test đạt 15/15, nhưng người soát mở kết quả thật thì thấy một con số sai. Vậy người soát phải tự chạy lại, không tin lời báo.
- Sửa xong mà bên soát vẫn thấy số cũ, vì server chưa chạy lại. Vậy người làm phải ghi cần làm gì để thấy bản mới.
- Giữa các lượt vẫn phải có người dán lệnh. Đây là chỗ factory này bỏ đi.

![Quy trình](workflow.png)

| # | Ai | Làm gì | Thẻ ở cột | Chưa đạt thì |
|---|---|---|---|---|
| 1 | **Tôi** | Nêu việc và kết quả đúng. Phiên Claude Code đang mở soạn thẻ giúp, **tôi đọc và duyệt một lần** | Todo | Sửa thẻ |
| 2 | builder | Làm theo thẻ, tự test, ghi phần thay đổi và kết quả test ra file bàn giao | In Progress | Kẹt thì báo tôi ngay |
| 3 | reviewer | Đọc thay đổi, chạy lại test, so với từng dòng "Xong khi". Kết luận `ĐẠT` hoặc `CHƯA ĐẠT` kèm danh sách lỗi | Chờ soát | Trả builder, tối đa 3 lượt |
| 4 | **Tôi** | Thử như người dùng, duyệt | Chờ chủ thử | Trả builder |
| 5 | **Tôi** | Đưa vào dùng, đóng thẻ | Done | |

Tôi đứng ở ba chỗ: duyệt thẻ ở đầu, thử ở bước 4, đưa vào dùng ở bước 5. Giữa hai đầu đó hai agent tự chuyển việc cho nhau. Một lượt là một lần reviewer soát. Hết 3 lượt vẫn chưa đạt thì factory dừng và báo tôi kẹt ở dòng nào.

Mỗi việc là một thẻ trên bảng việc (Linear). Thẻ gồm: tiêu đề, người chịu trách nhiệm (luôn là tôi, không gắn cho AI), hạn, ngữ cảnh, phạm vi được sửa, đầu ra, và 5 đến 10 dòng "Xong khi" viết trước khi làm. Cuối cùng ai cũng so với đúng những dòng đó. Thẻ đang ở cột nào là việc đang ở bước đó, nên tôi không phải hỏi tiến độ nữa.

## 3. Sơ đồ tổ chức và hai agent

![Sơ đồ tổ chức](org-chart.png)

| Agent | Vai trò | Chạy bằng | Nhận việc từ | Chuyển cho | Ngày chạy thử đạt |
|---|---|---|---|---|---|
| [`builder`](agents/builder.md) | Dựng và sửa theo thẻ, tự test | Claude Code, agent phụ | Tôi, qua thẻ việc | reviewer | 23/12 |
| [`reviewer`](agents/reviewer.md) | Đọc độc lập, chạy lại test, kết luận | Codex, chế độ chỉ đọc | builder, qua file bàn giao | builder nếu chưa đạt, tôi nếu đạt | 23/12 |

Hai agent dùng model của hai hãng khác nhau, để người viết và người chấm không cùng một cách nghĩ.

Phiên Claude Code nơi tôi gõ lệnh không tính là một agent. Nó chỉ chuyển việc theo [`CLAUDE.md`](CLAUDE.md): chép thẻ, gọi builder, gọi reviewer, kéo thẻ qua các cột. Nó không viết code và không tự kết luận đạt.

Việc agent không được tự làm:

| | builder | reviewer |
|---|---|---|
| Tự làm | Tạo và sửa file trong thư mục thẻ cho phép, chạy test | Đọc file, chạy lại test |
| Phải hỏi tôi | Đẩy code, xoá file không do mình tạo, cài gói, dịch vụ tốn tiền, gửi ra ngoài | Mọi việc cần ghi hoặc cần mạng |
| Cấm | Mở file chứa khoá, ghi ra ngoài thư mục được phép, sửa thẻ khác | Sửa hoặc tạo file, đổi dữ liệu thật, mở file chứa khoá |

Phần chặn được bằng máy nằm ở [`.claude/settings.json`](.claude/settings.json), đã thử ngày 22/12: builder bị chặn đọc file `.env`, chặn ghi ra ngoài repo, chặn sửa brief của chính nó. Reviewer chạy ở chế độ chỉ đọc nên tạo file và sửa file đều bị chặn. Phần chưa chặn được bằng máy được ghi rõ trong brief là "chỉ là lời dặn".

## 4. Lần chạy thật ngày 23/12

Việc giao: thẻ AGE-10, dựng công cụ quét thông tin riêng (khoá, email, đường dẫn máy, tên riêng) trước khi đẩy repo công khai. Tôi dùng chính công cụ này để soát repo bạn đang đọc. Phần tên riêng được kiểm bằng một danh sách chỉ nằm trên máy tôi, nên bạn chạy lại sẽ thấy dòng "bỏ qua kiểm tên riêng".

| Giờ | Việc xảy ra | Ảnh |
|---|---|---|
| 10:20 | Lần đầu gõ lệnh: phiên dừng ở bước 1 vì chưa đọc được thẻ trên bảng việc | [01](screenshots/01-lan-dau-ket-chua-noi-bang-viec.png) |
| 10:23 | Gõ `chạy thẻ AGE-10`. Phiên chính chép thẻ vào `briefs/`, kéo thẻ sang In Progress, giao builder | [02](screenshots/02-giao-viec-cho-builder.png) |
| 10:28 | builder báo 47/47 ca test xanh. Phiên chính kéo thẻ sang Chờ soát, gọi reviewer | [03](screenshots/03-builder-xong-goi-reviewer.png) |
| 10:30 | reviewer chạy lại test, chấm đạt 8 trên 9 dòng "Xong khi", dòng 9 là phần tôi thử. Factory dừng, chờ tôi | [04](screenshots/04-reviewer-ket-luan-cho-chu.png) |
| Sau đó | Thẻ sang cột Chờ chủ thử. Dòng 9 được thử trên chính repo này, rồi tôi đóng thẻ. Kết quả thử ghi ở [`handoff/AGE-10-chu-thu.md`](handoff/AGE-10-chu-thu.md) | [05](screenshots/05-bang-viec-cho-chu-thu.png) |

Từ lúc gõ lệnh tới lúc factory dừng chờ tôi là 7 phút. Tôi không phải dán lời nào giữa hai agent. Lần làm tay ngày 22/12 mất 27 phút.

Thứ factory để lại sau lần chạy:

- Bản chép nguyên văn thẻ việc, kèm bình luận trên thẻ: [`briefs/AGE-10.md`](briefs/AGE-10.md)
- File bàn giao của builder, có 10 điều nó tự quyết: [`handoff/AGE-10-builder.md`](handoff/AGE-10-builder.md)
- Kết luận của reviewer, viết theo luật cũ nên dòng đầu ghi `CHƯA ĐẠT` (xem mục 5): [`handoff/AGE-10-reviewer-luot-1.md`](handoff/AGE-10-reviewer-luot-1.md)
- Kết quả thử dòng 9 và quyết định đóng thẻ: [`handoff/AGE-10-chu-thu.md`](handoff/AGE-10-chu-thu.md)
- Công cụ: [`tools/quet-rieng-tu/`](tools/quet-rieng-tu/)

Trong ảnh, các ô đen là chỗ tôi che đường dẫn máy và thông tin tài khoản.

## 5. Bước bị kẹt và tôi sửa gì

| Kẹt ở đâu | Vì sao | Đã sửa |
|---|---|---|
| Bước 1, lần gõ lệnh đầu tiên: phiên không đọc được thẻ | Kết nối tới bảng việc được khai báo theo từng thư mục. Thư mục repo mới chưa có | Khai báo kết nối cho thư mục này, mở phiên mới. Lần hai chạy được |
| Bước 3: reviewer ghi cả thẻ là `CHƯA ĐẠT` dù 8 dòng đều đạt | Dòng 9 ghi "Chủ kiểm". Brief của reviewer bảo dòng nào không thử được thì tính chưa đạt. builder không sửa được dòng này, nên thẻ sẽ kẹt mãi ở Chờ soát | Sửa brief reviewer: dòng "Chủ kiểm" ghi `chờ chủ`, không tính vào kết luận. Sửa bước 6 trong [`CLAUDE.md`](CLAUDE.md) cho khớp |
| Bước 3: kết luận của reviewer chứa đường dẫn đầy đủ trên máy tôi | Brief chưa dặn | Chính công cụ vừa dựng bắt được chỗ này. Tôi đổi dòng đó thành đường dẫn tính từ gốc repo, và thêm một dòng vào "Bài học" của reviewer |

Chỗ còn yếu, tôi sẽ sửa ở các lần chạy sau:

- Thẻ đầu tiên đạt ngay lượt 1, nên ba nhánh chưa được thử thật: reviewer trả lại builder kèm danh sách lỗi, hết 3 lượt, và tôi thử thấy chưa đạt rồi trả thẻ.
- Dòng "Xong khi" nào do tôi thử thì thẻ phải ghi sẵn cách thử và dữ liệu thử. Thẻ AGE-10 chưa ghi, nên tôi phải tự nghĩ.
- builder vẫn có thể ghi file ra ngoài thư mục được phép bằng lệnh shell. Luật hiện chỉ chặn công cụ sửa file.
- Công cụ quét không đọc được ảnh. Ảnh chụp màn hình tôi vẫn soát bằng mắt.

## 6. Cách chạy một việc

1. Viết thẻ việc trên bảng việc, có các dòng "Xong khi". Tôi đọc và duyệt một lần.
2. Mở Claude Code ở gốc repo, gõ: `chạy thẻ <mã thẻ>`. Cách phiên chính chạy một vòng nằm ở [`CLAUDE.md`](CLAUDE.md).
3. builder làm, reviewer soát, tối đa 3 lượt. Đạt thì dừng, chờ tôi thử.

Trước mỗi lần đẩy repo: `node tools/quet-rieng-tu/quet.mjs .`
