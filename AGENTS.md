<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Mây Studio - Đà Lạt: quy tắc dự án

Website demo cho studio ảnh cưới. Mục tiêu chính: khách **đặt lịch / nhận tư vấn**.

**Trước khi làm bất kỳ thay đổi nào về giao diện, nội dung hoặc chức năng, đọc [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md).** Mã F.. và Q.. bên dưới nằm trong file đó.

## 1. Phạm vi

- Mỗi thay đổi phải phục vụ một mã F.. hoặc một yêu cầu trực tiếp của người dùng. Không tự thêm tính năng ngoài phạm vi.
- Nếu yêu cầu mới mâu thuẫn với REQUIREMENTS.md: nêu mâu thuẫn, theo quyết định của người dùng, rồi cập nhật file đó.
- Khi yêu cầu thay đổi hoặc một mục Q.. được trả lời: cập nhật mục liên quan và lịch sử thay đổi trong REQUIREMENTS.md cùng lúc với code.

## 2. Nội dung

- **Không bịa**: giá, tên gói, khuyến mãi, địa chỉ, giờ mở cửa, số năm kinh nghiệm, số khách, giải thưởng, review, tên cặp đôi, địa điểm chụp. Thiếu thì dùng cách xử lý tạm ở mục 9 của REQUIREMENTS.md.
- Review chỉ hiển thị khi có nguồn xác thực kèm link. Không có thì ẩn cả phần, không dùng review mẫu.
- Nội dung `[ĐỀ XUẤT]` không viết thành cam kết hoặc so sánh nhất ("số 1", "tốt nhất").
- Tên thương hiệu: "Mây Studio - Đà Lạt", hoặc "Mây Studio" khi cần ngắn. Không dùng "Bão Mây Studio" (Q01).
- Mọi chữ người dùng nhìn thấy, gồm cả lỗi form, `alt`, `aria-label` và metadata, là tiếng Việt có dấu.
- Không đưa thông tin nội bộ (mục 1 của REQUIREMENTS.md) lên web hoặc vào code phía client.

## 3. Thiết kế

- Bộ style và bảng token nằm ở mục 6 của REQUIREMENTS.md. Nền trắng; nền đen chỉ ở footer; `champagne` chỉ dùng ở footer.
- Góc vuông (trừ ảnh hình thoi ở hero, ô cắt chéo ở album và thẻ bo góc ở băng ảnh dịch vụ), không đổ bóng, không parallax (trừ ảnh lớn ở `photo-band` đứng yên khi cuộn, theo yêu cầu người dùng), không hạt nhiễu, không gradient trang trí (trừ lưới chấm ở giới thiệu), không phủ lớp mờ lên ảnh (trừ thẻ hai bên ở băng ảnh dịch vụ, mờ nhẹ).
- Tiêu đề section dùng class `section-title` (Noto Serif Display, letter-spacing không âm). Album và trang phục nằm chung một section, lọc bằng 4 tab: Ngoại cảnh, Studio, Váy cưới, Áo dài.
- **Chống AI slop**, không đưa trở lại:
  - thẻ có viền gồm ảnh, tiêu đề, mô tả; danh sách ưu điểm dạng tiêu đề kèm câu phụ; nhãn nhỏ phía trên tiêu đề (ngoại lệ: phần giới thiệu, theo mẫu người dùng chọn);
  - đường kẻ mảnh để trang trí hoặc ngăn section; phân tách bằng khoảng trống và ảnh (ngoại lệ: đường chéo ở hero, theo mẫu người dùng chọn);
  - hai section liền nhau có cùng bố cục;
  - câu thơ, câu sáo ("rạng rỡ", "nhẹ nhàng", "chuyện tình mình"). Tiêu đề gọi đúng tên nội dung, câu chữ nói điều studio làm;
  - hiệu ứng trượt/mờ dần giống nhau khi cuộn tới từng section. Chuyển động chỉ dùng để phản hồi thao tác (phóng nhẹ ảnh hero khi rê chuột, băng ảnh dịch vụ, tab, lightbox; băng ảnh dính lại và chuyển thẻ theo quãng cuộn, không chạy theo giờ); ngoại lệ là sóng sáng ở tên studio trong hero, vòng chữ xoay ở giới thiệu, theo yêu cầu người dùng.
- Lề dọc của section dùng `--section-y` (class `section`); không để khoảng trống lớn giữa hai section.
- Album là các dải 7 ảnh cắt theo đường chéo 45° (`lib/mosaic.ts`), theo mẫu người dùng chọn; mỗi tab hiện 1 dải, dải sau mở bằng nút "Xem thêm"; bấm vào ảnh thì xem đầy đủ. Đổi ảnh thì chỉnh `focus` trong `lib/photos.ts` để không cắt mặt. Chỉ thanh tab dính dưới header khi cuộn trong section, tiêu đề thì cuộn đi. Không dùng ảnh đọc được tên cặp đôi hoặc ngày cưới.
- Review chỉ bật bằng dữ liệu trong `lib/reviews.ts`; danh sách trống thì không để lại dấu vết nào trên trang.
- Khai báo màu và font thành token trong `app/globals.css`, đồng bộ với theme của antd. Không hardcode mã màu trong component.
- Ảnh cưới là trọng tâm. Chỉ có giao diện sáng.
- Font phải có subset `vietnamese`.
- Làm mobile trước, kiểm tra ở 360, 768 và 1280px. Vùng bấm tối thiểu 44x44px.
- Hai website tham khảo chỉ để lấy cảm hứng, không sao chép ảnh, nội dung hay bố cục nguyên bản.

## 4. Ảnh

- Chỉ dùng logo và ảnh từ Drive của khách. Không dùng ảnh stock hoặc ảnh AI thay cho tác phẩm của studio.
- Tải về, tối ưu và đặt tên có nghĩa trong `public/images/`. Không hotlink Drive hay Facebook.
- Dùng `next/image` với `sizes` và `alt` đúng nội dung ảnh. Không làm méo ảnh, không cắt mất mặt người.
- Không vẽ lại hoặc đổi kiểu chữ logo; chỉ được cắt khoảng trắng, tách nền và đổi sang một màu.

## 5. Code

- Next.js 16 App Router, React 19, TypeScript strict, Tailwind 4, antd 6. Không thêm thư viện khi những thứ này đã đủ.
- Mặc định là Server Component. Chỉ đặt `'use client'` ở component nhỏ nhất cần tương tác.
- `cacheComponents` đang bật: đọc docs đi kèm Next.js trước khi viết phần lấy dữ liệu hoặc cache.
- Dùng Tailwind cho bố cục; antd cho control phức tạp như form và chọn ngày.
- SĐT, link Facebook, Zalo, Maps và nội dung dịch vụ đặt tại một nơi dùng chung, không lặp lại trong component.
- Mọi chuyển động phải hỗ trợ `prefers-reduced-motion`.
- Dùng HTML ngữ nghĩa, mỗi trang một `h1`, input có label, thao tác được bằng bàn phím và thấy rõ focus.

## 6. Form và liên hệ

- Mỗi phần nội dung chính phải có lối đến form tư vấn hoặc kênh liên hệ.
- Link gọi `tel:0961399468`, Zalo `https://zalo.me/0961399468`, Messenger `https://m.me/may.studi`.
- Kiểm tra dữ liệu ở cả client và server khi form có nơi nhận thật. Không ghi SĐT của khách vào log.
- Không báo "đặt lịch thành công" nếu dữ liệu chưa thực sự được gửi đi (Q04).
- Secret chỉ nằm trong `.env*`, không dùng tiền tố `NEXT_PUBLIC_`.

## 7. Trước khi báo xong

1. `npm run lint` và `npm run build` không lỗi. Không chạy được thì nói rõ.
2. Thay đổi giao diện: xem thật trên trình duyệt ở 3 kích thước tại mục 3.
3. Đối chiếu tiêu chí nghiệm thu của mã F.. liên quan.
4. Báo cáo: đã làm gì, đã kiểm tra gì, còn mục Q.. nào ảnh hưởng.
