# Agent factory của tôi: nói một câu, máy làm tới xong

Tôi làm một mình và giao phần lớn việc dựng sản phẩm cho AI agent. Factory này nhận một câu nói thường, tự viết thành thẻ việc, làm, soát, rồi ghép vào dự án thật. Nó chạy nền trên máy tôi, làm cả lúc tôi nghỉ và ngủ, và chỉ làm việc tôi giao.

| Phần | Nằm ở đâu |
|---|---|
| Việc tôi làm hằng ngày, quy trình đã chọn, bước bị kẹt | File này, mục 1, 2 và 5 |
| Hình quy trình | [`workflow.png`](workflow.png) |
| Sơ đồ tổ chức | [`org-chart.png`](org-chart.png) |
| Mô tả từng agent | [`agents/`](agents/): `dieu-phoi`, `viet-the`, `builder`, `reviewer`, `thu-ky` |
| Ảnh một lần chạy thật | [`screenshots/`](screenshots/) |
| Bản đầu, hai agent, ngày 23/12 | [`ban-dau/`](ban-dau/) |

## 1. Việc tôi đang làm hằng ngày

Agent đọc lại lời tôi gõ trong các phiên làm việc còn hoạt động trong ba tháng gần đây. Có phiên kéo dài từ trước đó, nên tổng cộng là 85 phiên, khoảng 3.400 tin, trải trên 109 ngày có làm việc. Nó xếp nhóm theo từ khoá trong tin. Cột "Số ngày" là số ngày có ít nhất một tin thuộc nhóm đó. Đây là số máy đếm, dùng để so nhóm nào nhiều hơn, không phải số chính xác. Tôi đã bỏ các nhóm việc riêng tư. Danh sách gom lúc chưa có factory, nên cột "Hiện làm thế nào" là cách làm lúc đó.

**Vòng dựng, soát, sửa** (vai trò: người làm và người soát). Đây là quy trình tôi chọn để dựng factory.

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

- Tôi hỏi "việc này tới đâu rồi" ở 77 trên 109 ngày. Lúc đó tôi không có một chỗ nào để nhìn toàn cảnh.
- Kiểm thử và báo lỗi đi cùng nhau gần như mỗi ngày có build. Một lỗi thường phải sửa đi sửa lại vài vòng.
- Chuyển lời giữa các phiên và nhờ viết câu lệnh không tạo ra sản phẩm. Đó là công tôi bỏ ra để các phiên khớp nhau.

## 2. Quy trình tôi chọn: dựng, soát, sửa

Tôi chọn vòng này vì nó lấy của tôi nhiều sức nhất, và nằm trong mọi việc dựng sản phẩm khác. Ngày 22/12 tôi cho chạy vòng này bằng tay một lần, nhờ Skydive (trợ lý điều khiển máy của ChatGPT) đóng vai tôi chuyển lời giữa bên làm và bên soát: ra một công cụ nhỏ chạy được sau 27 phút và 3 lượt soát. Ngày 23/12 tôi dựng [bản đầu hai agent](ban-dau/). Bản đầu chạy được nhưng tôi vẫn phải tự viết thẻ đủ mục, tự gõ lệnh cho từng thẻ, và đóng phiên Claude là dừng. Bản này bỏ ba chỗ đó.

![Quy trình](workflow.png)

| # | Ai | Làm gì | Chưa đạt thì |
|---|---|---|---|
| 1 | **Tôi** | Nói một câu: gõ `/nha-may` trong Claude, gõ trên trang điều khiển, hoặc tạo thẻ trên điện thoại | |
| 2 | `viet-the` | Đọc dự án, viết thẻ có "Xong khi" và lệnh kiểm. Một phiên khác soát thẻ. **Chức năng mới thì chờ tôi duyệt một lần** | Viết lại thẻ |
| 3 | Chương trình | Xếp hàng. 10 phút xem một lần: tôi có đang dùng máy không, còn hạn mức và bộ nhớ không | Để đó, xem lại sau |
| 4 | `builder` | Làm trên một bản chép của dự án, tự kiểm | |
| 5 | Chương trình | Đo file nào đã đổi, chạy lại từng lệnh kiểm | Trả `builder` |
| 6 | `reviewer` | Tự chạy lại từng dòng "Xong khi", xét riêng điều tên thẻ nói đã thành thật chưa | Trả `builder`, tối đa 3 vòng. Mới xong một phần thì `viet-the` viết thẻ cho phần thiếu |
| 7 | Chương trình | Cất bản cũ, ghép phần đạt vào dự án thật. `thu-ky` ghi kết quả lên bảng việc | Hoàn lại được bằng một nút |
| 8 | **Tôi** | Thử, chỉ khi cần mắt hay tai người. Gõ "đạt" là xong | Gõ "không đạt: …", việc quay lại bước 2 kèm đúng lời tôi |

Việc lớn hoặc dự án mới thì trước bước 1 có thêm một bước: `/brainstorm-viec`. Tôi và `dieu-phoi` mổ xẻ ý tưởng tới khi tôi nói "chốt", tôi duyệt kế hoạch một trang, rồi kế hoạch mới vào hàng. Bước này vừa thêm ngày 25/12, chưa có dự án thật nào đi hết đường đó.

Bốn thứ luôn chờ tôi, việc nào cũng vậy: tiêu tiền, khóa và thông tin cá nhân, gửi ra ngoài máy, xóa dữ liệu.

## 3. Sơ đồ tổ chức

![Sơ đồ tổ chức](org-chart.png)

Tôi chỉ nói chuyện trực tiếp với `dieu-phoi`. Bốn agent còn lại chạy không người trông, mỗi lượt là một phiên mới, và chuyển việc cho nhau bằng file.

| Agent | Vai trò | Model | Không được |
|---|---|---|---|
| [`dieu-phoi`](agents/dieu-phoi.md) | Nhận câu của tôi, kể tình hình, mổ xẻ việc lớn | Phiên tôi đang mở | Làm thay, duyệt thay tôi |
| [`viet-the`](agents/viet-the.md) | Biến một câu thành thẻ làm được | Opus, Sonnet soát lại | Sửa file, chạy lệnh |
| [`builder`](agents/builder.md) | Làm theo thẻ, tự kiểm | Sonnet, việc rủi ro cao dùng Opus | Tự kết luận đạt, đụng dự án thật |
| [`reviewer`](agents/reviewer.md) | Tự chạy lại, kết luận | Opus | Sửa file |
| [`thu-ky`](agents/thu-ky.md) | Ghi lên bảng việc | Haiku | Đọc hay ghi file, đổi thẻ khác |

Việc nào chương trình thường làm được thì tôi không giao cho agent: xếp hàng, đo file, chạy lệnh kiểm, ghép, hoàn lại. Đẩy code, cài gói và mở file khóa cũng bị chương trình chặn, không chỉ là lời dặn.

## 4. Một lần chạy thật, ngày 25/12

Tôi giao một câu cho phần lồng tiếng Việt của Philomath, công cụ học qua video của tôi: làm nốt hai việc còn lại trong file bàn giao.

| Giờ | Việc xảy ra | Ảnh |
|---|---|---|
| 08:46 | Tôi giao một câu. Đang hết hạn mức nên việc nằm chờ trong hàng | |
| 10:36 | `viet-the` hiểu câu đó thành hai việc và chia làm ba thẻ: AGE-41, 42, 43 | [01](screenshots/01-giao-mot-cau-thanh-ba-the.png) |
| 10:39 – 10:58 | AGE-41: `builder` đọc nốt các câu còn thiếu, `reviewer` cho đạt ngay vòng 1 | [02](screenshots/02-nhat-ky-cac-agent-chuyen-viec.png) |
| 10:58 – 11:21 | AGE-42: `builder` ghép video 3 phút, lệnh kiểm đạt hết. `reviewer` vẫn trả lại: script kiểm hỏi mạng ngầm mỗi lần chạy, trái một dòng "Xong khi" | [03](screenshots/03-nguoi-soat-tra-viec-lai.png) |
| 11:21 – 11:29 | `builder` sửa, `reviewer` soát vòng 2, đạt, máy ghép vào dự án | [04](screenshots/04-ket-qua-the-42.png) |
| 11:29 | Dừng, vì đã dùng quá phần hạn mức chừa cho tôi làm việc | [02](screenshots/02-nhat-ky-cac-agent-chuyen-viec.png) |
| 15:39 – 16:15 | AGE-43: đọc lại hai câu bị sai chữ, đạt vòng 1 | |

Kết quả: một câu thành ba thẻ, ba thẻ đạt, bốn vòng làm và soát, 85 phút máy làm. Tôi không phải dán lời nào giữa các agent. AGE-42 và AGE-43 còn chờ tôi nghe bằng tai ([05](screenshots/05-cho-toi-thu.png)), nên tôi chưa tính là xong hẳn.

Ảnh 01, 04, 05 chụp trên trang điều khiển. Ảnh 02, 03 là nội dung file nhật ký và file lời nhắn giữa hai agent, mở bằng trình duyệt. AGE-40 trong ảnh 02 là một việc khác chạy cùng ca. Các ô đen là chỗ tôi che.

## 5. Bước bị kẹt và tôi sửa gì

| Kẹt ở đâu | Vì sao | Đã sửa |
|---|---|---|
| Bước 5, AGE-42: lệnh kiểm đạt mà việc chưa đúng | Lệnh kiểm tìm chữ `http` trong file, còn thư viện gọi mạng ngầm nên không có chữ đó | `reviewer` bắt được vì tự đọc và chạy lại. Điều này ghi vào "Bài học" của [`reviewer`](agents/reviewer.md) |
| Bước 6, đêm 24/12: một thẻ tên "cả bộ kiểm đạt" bị đóng khi mới xong nửa | "Xong khi" có dòng "đạt, hoặc nêu lý do", nên dòng nào cũng đạt được | Máy trả lại thẻ có lối thoát như vậy. `reviewer` xét riêng tên thẻ. Thêm kết quả "Được một phần", phần thiếu tự quay lại làm tiếp |
| Bước 3: hết hạn mức là đứng luôn tới giờ hẹn | Factory hẹn một giờ cố định rồi không xem lại, dù hạn mức có thể mở sớm hơn | Còn việc chờ thì mỗi giờ đo lại một lần. Nhờ vậy việc ở mục 4 chạy từ 10:36, không phải chờ tới nửa đêm như giờ hẹn cũ |
| Trang điều khiển bày 32 "việc của bạn" mà không việc nào tôi giao cho nó | Factory tự gom câu hỏi từ các phiên chat khác | Tắt hẳn. Giờ nó chỉ nhận, làm và hỏi về việc tôi giao |

Chỗ còn yếu:

- Chưa có đêm nào nó làm trọn một loạt việc tôi giao mà không ai trông.
- Việc cần tai hay mắt người vẫn dồn về tôi. Hai thẻ ở mục 4 đang chờ đúng chỗ này.
- Hạn mức là nút thắt lớn nhất: ba thẻ ở mục 4 cần 85 phút máy làm nhưng trải từ sáng tới chiều.

## 6. Mã nguồn

Factory chạy trên máy Windows của tôi, viết bằng Node, gọi Claude Code và Linear. Repo này chỉ có quy trình, mô tả agent và bằng chứng chạy. Mã nguồn chưa công khai vì còn gắn với đường dẫn và các dự án riêng của tôi.
