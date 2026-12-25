# Yêu cầu dự án: Website demo Mây Studio - Đà Lạt

Nguồn: Phiếu Dev 138 (`may-studio-da-lat.pdf`), giao ngày 24/12/2026.
File này là nguồn yêu cầu chính của dự án. Quy tắc thực hiện nằm ở [AGENTS.md](../AGENTS.md).

**Nhãn trạng thái**

| Nhãn | Ý nghĩa | Cách dùng trên web |
|---|---|---|
| `[PHIẾU]` | Phiếu ghi rõ | Dùng được |
| `[ĐỀ XUẤT]` | Phiếu ghi là đề xuất hoặc tham khảo, khách chưa xác nhận | Dùng cho demo, không trình bày như cam kết của studio |
| `[KIỂM TRA]` | Không có trong phiếu, dev tự kiểm tra từ link trong phiếu ngày 25/12/2026 | Dùng được |
| `[THIẾU]` | Phiếu bỏ trống hoặc chưa rõ | Không tự điền, xem mục 9 |

## 1. Thông tin doanh nghiệp

| Mục | Giá trị | Trạng thái |
|---|---|---|
| Tên | Mây Studio - Đà Lạt | `[PHIẾU]`, khớp logo và Google Maps |
| Ngành | Studio chụp ảnh cưới (phiếu ghi "Sudio", lỗi gõ) | `[PHIẾU]` |
| Khu vực | Đà Lạt | `[PHIẾU]` |
| SĐT / Zalo | 0961399468 | `[PHIẾU]` |
| Facebook | https://www.facebook.com/may.studi/ (đúng là `may.studi`, không có chữ "o") | `[PHIẾU]` |
| Google Maps | https://maps.app.goo.gl/CF1mfBabMfSzTWJw7 | `[PHIẾU]` |
| Tọa độ | 11.96475, 108.4531693 | `[KIỂM TRA]` |
| Website hiện tại, địa chỉ chữ, giờ mở cửa | | `[THIẾU]` |

Thông tin nội bộ, **không đưa lên web**: STT 138, mã DN0108, sale phụ trách Trọng Phúc, người liên hệ Trang, độ ưu tiên.

## 2. Mục tiêu và khách hàng

- **Mục tiêu website** `[PHIẾU]`: đặt lịch / nhận tư vấn.
- **Ngôn ngữ** `[PHIẾU]`: tiếng Việt.
- **Ưu tiên** `[PHIẾU]`: Gấp.
- **Khách hàng mục tiêu** `[ĐỀ XUẤT]`:
  - Các cặp đôi chuẩn bị kết hôn tại Đà Lạt và vùng lân cận.
  - Cô dâu cần váy/áo dài cưới và makeup.
  - Khách muốn chụp cưới theo phong cách trẻ trung, lãng mạn hoặc sang trọng.

## 3. Dịch vụ `[PHIẾU]`

1. Chụp ảnh cưới trong studio và ngoại cảnh.
2. Album cưới theo concept.
3. Tư vấn và cho thuê váy cưới, áo dài.
4. Makeup cô dâu.
5. Tư vấn gói chụp / combo cưới. **Chi tiết gói cần xác nhận**: không có tên gói, giá hay hạng mục.

## 4. Điểm mạnh (USP) `[ĐỀ XUẤT]`

Phiếu ghi đây là mô tả tham khảo từ nguồn công khai, chưa phải xác nhận chính thức:

- Đa dạng phong cách chụp và bối cảnh.
- Hỗ trợ lựa chọn trang phục theo vóc dáng.
- Ekip tư vấn, makeup và hướng dẫn tạo dáng.
- Có các lựa chọn gói dịch vụ.

## 5. Chức năng bắt buộc `[PHIẾU]`

Làm một trang duy nhất, mọi section nằm trên cùng trang (người dùng quyết định 25/12/2026). Tiêu chí nghiệm thu do dev diễn giải từ phiếu.

| Mã | Chức năng | Tiêu chí nghiệm thu |
|---|---|---|
| F01 | Trang chủ | Thấy ngay tên studio, dịch vụ chính và nút đặt lịch tư vấn |
| F02 | Giới thiệu studio | Chỉ dùng nội dung ở mục 1, 3, 4 |
| F03 | Gallery album theo concept | Phân biệt được studio và ngoại cảnh; xem được ảnh lớn |
| F04 | Bộ sưu tập váy / áo dài | Phân biệt được váy cưới và áo dài; có lối đến form tư vấn |
| F05 | Dịch vụ makeup | Có mô tả và lối đến form tư vấn |
| F06 | Gói cưới | Không có giá/hạng mục khi chưa xác nhận; dẫn đến tư vấn |
| F07 | Form đăng ký lịch tư vấn | Kiểm tra dữ liệu nhập, báo lỗi tiếng Việt, có trạng thái đang gửi / thành công / thất bại |
| F08 | Nút gọi / Zalo / Messenger | Đủ cả 3, mở đúng số và đúng trang, dễ bấm trên di động |
| F09 | Bản đồ chỉ đường | Mở đúng địa điểm trên Google Maps |
| F10 | Hiển thị tốt trên di động | Dùng được từ 360px, không tràn ngang |
| F11 | Review | Chỉ dùng đánh giá có nguồn xác thực; chưa có thì **ẩn toàn bộ phần này** |

Phiếu không yêu cầu: giỏ hàng, thanh toán, đăng nhập, trang quản trị, đa ngôn ngữ.

## 6. Thiết kế `[ĐỀ XUẤT]`

- **Phong cách theo phiếu**: ảnh cưới nổi bật, bố cục editorial tối giản, hiện đại và sang trọng; trắng ngà, đen than, champagne.
- **Hướng riêng của Mây** (người dùng chốt 25/12/2026, để khác hai demo HongKong Wedding và GEM Bridal): thoáng, nhẹ, nhiều ảnh thiên nhiên Đà Lạt, chỉ footer có nền đen.
- **Style**: Minimalist Monochrome làm khung; hero có chữ và liên hệ bên trái, 6 ảnh hình thoi giữ nguyên màu gốc cùng đường chéo bên phải (mobile: 5 ảnh ở trên, chữ ở dưới); Exaggerated Minimalism cho tên studio ở hero; giới thiệu là cụm 3 ảnh chồng lớp bên trái, chữ và 3 mục có icon bên phải (không dùng số liệu khi khách chưa xác nhận); album là các dải 7 ảnh cắt chéo 45°, thanh tab dính dưới header (gộp cả váy cưới và áo dài, 4 tab); dịch vụ là băng ảnh cong lặp vòng gồm 5 thẻ, thẻ giữa lớn nhất và có mô tả kèm link; makeup có tiêu đề hai dòng so le, ảnh nhỏ ở đáy trái và chân dung lớn sát mép phải; Accessible & Ethical làm chuẩn chung.
- **Tránh**: Social Proof, Parallax, Vintage Analog, Dark Mode, Aurora UI, Nature Distilled, Soft UI, và các dấu hiệu AI slop liệt kê ở mục 3 của AGENTS.md.
- **Font**: Noto Serif Display cho tiêu đề (cùng kiểu chữ tương phản cao với các ảnh thiết kế của studio), Be Vietnam Pro cho nội dung.
- **Token màu** (chưa phải nhận diện chính thức):

| Token | Mã | Dùng cho |
|---|---|---|
| (trắng) | #FFFFFF | Nền chính |
| `backdrop` | #D1D6DA | Nền chờ của bản đồ, lấy mẫu từ phông xám trong ảnh studio |
| `ink` | #1E1E1E | Chữ chính, link, nút chính, footer |
| `graphite` | #5A5752 | Chữ phụ |
| `field` | #928C83 | Viền ô nhập, không dùng cho chữ |
| `ivory` | #FAF8F4 | Chữ trên nền `ink` |
| `champagne` | #D4BC94 | Chỉ ở footer |
| `champagne-deep` | #8A6A3C | Màu khi rê chuột lên nút, số điện thoại |

- **Dòng chữ**: không để rớt một chữ ở dòng cuối tại mọi kích thước màn hình; dùng hàm `keep()` trong `lib/text.ts`.
- **Màn hình lớn**: nội dung giãn và phóng theo màn hình, không để trống hai bên. Hero vừa đủ một màn hình; từ 1536px trở lên thì cao tối đa `max(720px, 38vw)` để thấy được phần kế tiếp.
- **Tham khảo**, khách chưa xác nhận: https://gaonauwedding.com/ và https://wedding.guustudio.vn/

## 7. Tư liệu

| Loại | Link `[PHIẾU]` | Nội dung `[KIỂM TRA]` |
|---|---|---|
| Logo | https://drive.google.com/drive/folders/1MSJqdawPWh8F2O9Otb7R-5sr6u6RIAEa?usp=drive_link | 2 ảnh JPG: logo chữ ký màu đen trên nền trắng (`473189385_…`), và một ảnh cưới ngoại cảnh ngang 2048x1366 (`776383653_…`) |
| Ảnh | https://drive.google.com/drive/folders/1NsYz66_V39vM5xOlqGRzv52R6m3McKiO?usp=drive_link | 84 ảnh, đã xem hết ngày 25/12/2026: **không có ảnh áo dài**; một số ảnh chèn chữ sẵn; ảnh `941147961_…` có ảnh chụp tin nhắn riêng của khách, không dùng |

Logo không có bản SVG hoặc PNG nền trong suốt, và có nhiều khoảng trắng xung quanh. `public/images/temp-logo.png` là ảnh mẫu của template, không phải logo Mây Studio.

## 8. Bàn giao

Dev điền trên phiếu: **Dev phụ trách**, **Trạng thái demo**, **Link demo**, **Trạng thái gửi sale**. (Phiếu viết "3 ô vàng" nhưng thực tế có 4 ô.) Chọn "Xong - chờ sale gửi" thì phiếu tự đóng, nên chỉ chọn khi demo đã nghiệm thu xong.

## 9. Điểm cần xác nhận

| Mã | Vấn đề | Xử lý tạm trong demo |
|---|---|---|
| Q01 | Mục chức năng ghi "**Bão** Mây Studio - Đà Lạt", các chỗ khác ghi "Mây Studio - Đà Lạt" | Dùng "Mây Studio - Đà Lạt" (khớp logo và Maps) |
| Q02 | Ô "Khách đồng ý xem demo?" (bắt buộc) đang trống | Sale xác nhận trước khi gửi khách |
| Q03 | Hạn giao demo trống, phiếu nhắc "SALE GHI HẠN" | Hỏi sale |
| Q04 | Form gửi dữ liệu về đâu (Zalo, email, Google Sheet...)? | Form ghi rõ là bản demo. Khi có nơi nhận, đặt `CONSULTATION_WEBHOOK_URL` trong `.env` và bỏ dòng ghi chú demo trong `components/booking-form.tsx` |
| Q05 | Form cần những trường nào? | Đề xuất: họ tên, SĐT, dịch vụ quan tâm, ngày mong muốn, ghi chú; bắt buộc họ tên và SĐT |
| Q06 | Tên gói, giá, hạng mục | Chỉ ghi "Liên hệ tư vấn" |
| Q07 | Địa chỉ chữ, giờ mở cửa | Chỉ dùng link bản đồ, không ghi địa chỉ hay giờ |
| Q08 | Nội dung giới thiệu; câu USP trong phiếu bị cắt ở "chưa phải xác nhận chính thức từ" | Chỉ dùng mục 3 và 4 |
| Q09 | Review có nguồn xác thực | Ẩn phần review |
| Q10 | Màu, nhận diện chính thức và file logo gốc | Dùng đề xuất ở mục 6 và logo JPG đã xử lý |
| Q11 | Tên và phân loại concept của ảnh; quyền dùng ảnh khách của studio | Phân loại theo những gì thấy trong ảnh, không bịa tên cặp đôi hay địa điểm |
| Q13 | Ảnh áo dài | Đã có 18 ảnh trong `public/images/ao-dai` (25/12/2026). Nhiều ảnh lộ tên cặp đôi và ngày cưới nên chỉ dùng 7 ảnh không lộ tên |
| Q12 | Mục "Lưu ý / điều cần tránh" trống | Hỏi sale |

## 10. Lịch sử thay đổi

| Ngày | Thay đổi | Nguồn |
|---|---|---|
| 25/12/2026 | Tạo từ Phiếu Dev 138 | PDF, link Drive và Maps trong phiếu |
| 25/12/2026 | Dựng landing page một trang; chốt màu, font, bố cục 9 section; thêm Q13 | Bản mô tả thiết kế của người dùng |
| 25/12/2026 | Đổi hệ style và token màu ở mục 6 (thay bảng màu cũ), hero nền sáng, bento dịch vụ, 3 dải ảnh ngoại cảnh, review bật bằng dữ liệu | Phân tích style của người dùng |
| 25/12/2026 | Sửa toàn bộ section để bỏ dấu hiệu AI slop: đổi font tiêu đề, nền trắng thay nền ngà, bỏ đường kẻ champagne, bỏ bento và 2 trong 3 dải ảnh, viết lại chữ, bỏ hiệu ứng cuộn | Yêu cầu của người dùng |
| 25/12/2026 | Đổi bố cục hero sang mảng ảnh hình thoi có đường chéo, ảnh giữ màu gốc | Ảnh mẫu của người dùng |
| 25/12/2026 | Đổi bố cục giới thiệu sang cụm ảnh chồng lớp kèm 3 mục có icon | Ảnh mẫu của người dùng |
| 25/12/2026 | Gộp album và trang phục thành một section 4 tab, thêm ảnh áo dài | Yêu cầu của người dùng |
| 25/12/2026 | Hero: tên studio có hiệu ứng sóng sáng từng chữ cái, danh sách dịch vụ đổi thành câu tóm tắt 2 dòng | Yêu cầu của người dùng |
| 25/12/2026 | Album đổi sang dải ảnh cắt chéo, tiêu đề và thanh tab dính dưới header; link "Tư vấn mẫu này" chuyển vào khung xem ảnh lớn | Ảnh mẫu của người dùng |
| 25/12/2026 | Dịch vụ đổi từ danh sách chữ sang băng ảnh cong 5 thẻ | Ảnh mẫu của người dùng |
| 25/12/2026 | Makeup đổi sang bố cục tiêu đề so le và chân dung lớn bên phải | Ảnh mẫu của người dùng |
| 25/12/2026 | Hero: câu tóm tắt có hiệu ứng gõ chữ (TextType của React Bits), thêm thư viện gsap | Yêu cầu của người dùng |
| 25/12/2026 | Hero: ảnh phóng nhẹ khi rê chuột; giới thiệu: vòng chữ tự xoay | Yêu cầu của người dùng |
| 25/12/2026 | Album: chỉ thanh tab dính khi cuộn, tiêu đề cuộn đi | Yêu cầu của người dùng |
| 25/12/2026 | Dịch vụ: băng ảnh dính lại và chuyển thẻ theo quãng cuộn, thẻ hai bên mờ nhẹ | Yêu cầu của người dùng |
| 25/12/2026 | Hero: bỏ hiệu ứng gõ chữ ở câu tóm tắt, gỡ gsap | Yêu cầu của người dùng |
| 25/12/2026 | Album: tiêu đề và thanh tab thành hai hàng, căn giữa | Yêu cầu của người dùng |
| 25/12/2026 | Album: mỗi phân loại hiện 1 cụm ảnh, thêm nút "Xem thêm" khi còn ảnh | Yêu cầu của người dùng |
| 25/12/2026 | Ảnh lớn sau album đứng yên khi cuộn trang | Yêu cầu của người dùng |
| 25/12/2026 | Giảm khoảng trống giữa các section, băng ảnh dịch vụ lớn hơn | Yêu cầu của người dùng |
| 25/12/2026 | Hero: giới hạn chiều cao trên màn hình desktop lớn | Yêu cầu của người dùng |
| 25/12/2026 | Menu mobile cao hết màn hình, khóa cuộn trang khi mở, thêm link liên hệ ở đáy | Yêu cầu của người dùng (link liên hệ: bổ sung theo quy tắc mục 6) |
| 25/12/2026 | Album: khóa cuộn trang khi đang mở ảnh lớn | Yêu cầu của người dùng |
