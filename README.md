# M STORE

Dự án frontend mô phỏng cửa hàng thời trang nam. Người xem có thể duyệt bộ sưu tập, tìm sản phẩm, chọn màu và kích cỡ, rồi đặt một đơn mẫu ngay trong trình duyệt.

[**Mở chế độ phỏng vấn**](https://manhduc18.github.io/webbanhang/#demo) · [Xem cửa hàng](https://manhduc18.github.io/webbanhang/)

[![Giao diện dùng thử M STORE](assets/portfolio-preview.jpg)](https://manhduc18.github.io/webbanhang/#demo)

## Demo trong 60–90 giây

1. Mở **Dùng thử** và chọn **Bắt đầu dùng thử**. Trang mở mẫu sneaker màu be.
2. Chọn size 42, thêm vào giỏ. Đổi sang màu đen và thêm cùng size để thấy hai dòng riêng.
3. Mở **Giỏ hàng**, tiến hành đặt hàng và xác nhận đơn mẫu. Màn hình xác nhận có liên kết mở lịch sử đơn.
4. Nếu còn thời gian, tìm `ao ba lo` bằng ô tìm kiếm để minh họa tìm kiếm tiếng Việt không dấu.

Chế độ dùng thử sử dụng giỏ và lịch sử đơn riêng. Người xem không cần tài khoản hoặc thông tin cá nhân. Giao dịch và giao hàng đều là mô phỏng.

## Những gì có thể khám phá

- 54 sản phẩm và bốn bộ sưu tập phối đồ. Các sản phẩm có tùy chọn màu dùng chung một ảnh gốc để giữ phom dáng, góc chụp và nền ảnh.
- Menu danh mục có ảnh, tìm kiếm theo tên hoặc mã, lọc theo danh mục, phom dáng, màu, kích cỡ và giá.
- Trang chi tiết có tồn mẫu theo màu và size, quy đổi size giày US nam–EU, tỷ lệ sợi tham khảo, hướng dẫn bảo quản và giỏ hàng theo từng tổ hợp màu và size.
- Giao diện thích ứng cho máy tính và điện thoại. Các trang giao hàng, đổi trả và trợ lý trả lời theo từ khóa đều dùng dữ liệu mẫu.

## Cách triển khai

| Phần | Cách thực hiện |
| --- | --- |
| Giao diện | HTML, CSS và JavaScript thuần. GitHub Pages phục vụ tệp tĩnh, không cần bước build. |
| Tìm kiếm | Chuẩn hóa chữ thường, dấu tiếng Việt và chữ đ trước khi so khớp tên, mã, danh mục và màu. |
| Biến thể | Canvas đổi màu vùng chất liệu trên ảnh gốc. Mỗi tùy chọn màu có liên kết trực tiếp. Mỗi dòng giỏ được xác định bằng mã sản phẩm, kích cỡ và màu. |
| Lưu trữ | `localStorage` lưu giỏ, sản phẩm yêu thích và đơn mẫu. `sessionStorage` giữ trạng thái dùng thử trong tab hiện tại. |
| Tài nguyên | Ảnh sản phẩm được tạo bằng AI. Giá và tồn kho dùng cho mô phỏng. Cách tổ chức trang danh mục tham khảo từ [YODY](https://yody.vn/). |

Dự án hiện dùng dữ liệu tĩnh và chỉ xử lý ở trình duyệt. Hệ thống đơn hàng dùng chung, xác thực phía máy chủ và thanh toán thật là các bước phát triển tiếp theo.

## Chạy trên máy

Chạy lệnh sau trong thư mục dự án rồi mở [localhost:8000](http://localhost:8000/) để dùng đầy đủ chức năng đổi màu trên ảnh.

```sh
python -m http.server 8000
```

