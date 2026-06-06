# Cart Module — Nguyễn Đức Vỹ

Phần giỏ hàng và thanh toán của dự án Game Store.

## Cấu trúc project

```
cart-vy/
├── src/
│   ├── components/
│   │   └── Cart.jsx       ← Component chính (giỏ hàng + thanh toán)
│   ├── App.jsx            ← Màn hình chọn game + gọi Cart
│   └── index.js
├── public/
│   └── index.html
├── package.json
└── README.md
```

## Cách chạy

### Bước 1 — Cài thư viện (chỉ cần làm 1 lần)
```bash
npm install
```

### Bước 2 — Chạy app (chỉ cần 1 terminal, không cần json-server)
```bash
npm start
```

Mở trình duyệt vào **http://localhost:3000**

---

## Hướng dẫn demo

1. Bấm **"+ Thêm vào giỏ"** ở các game bất kỳ
2. Bấm nút **"🛒 Xem giỏ hàng"** để vào trang Cart
3. Có thể **xóa** từng sản phẩm hoặc bấm **"TIẾN HÀNH THANH TOÁN"**
4. Nhập email + tên ngân hàng rồi bấm **"XÁC NHẬN MUA TẤT CẢ"**

---

## Chức năng của Cart.jsx

- Hiển thị danh sách sản phẩm trong giỏ (ảnh, tên, giá)
- Nút xóa từng sản phẩm
- Tính tổng tiền tự động
- Popup thanh toán (nhập email + tên ngân hàng)
- Màn hình giỏ hàng trống khi không có sản phẩm

---

## Lưu ý

Project này không cần json-server vì Cart.jsx chỉ xử lý
dữ liệu được truyền vào qua props, không gọi API.
