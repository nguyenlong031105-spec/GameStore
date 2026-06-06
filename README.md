# GameDetail Module — Nguyễn Văn Long

Phần chi tiết sản phẩm, đánh giá và bình luận của dự án Game Store.

## Cấu trúc project

```
gamedetail-long/
├── src/
│   ├── components/
│   │   └── GameDetail.jsx     ← Component chính (3 tab)
│   ├── App.jsx                ← Danh sách game demo + gọi GameDetail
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

## Chức năng

Bấm vào bất kỳ game nào trong danh sách để mở popup **GameDetail** với 3 tab:

- **📋 Chi tiết** — Ảnh, mô tả, nhà phát triển, thể loại, cấu hình yêu cầu, giá, nút mua
- **⭐ Đánh giá** — Điểm trung bình, thanh progress bar từng mức sao, danh sách đánh giá
- **💬 Bình luận** — Form nhập tên + chọn sao + nội dung, danh sách bình luận

---

## Lưu ý

Project này không cần json-server vì `GameDetail.jsx` dùng dữ liệu
truyền vào qua props và quản lý bình luận bằng state nội bộ.
