# Auth Module — Phan Hội Anh

Phần đăng nhập / đăng ký của dự án Game Store.

## Cấu trúc project

```
auth-hoianh/
├── src/
│   ├── components/
│   │   └── Auth.jsx       ← Component chính (đăng nhập / đăng ký)
│   ├── App.jsx            ← Màn hình chào mừng sau đăng nhập
│   └── index.js
├── database.json          ← Dữ liệu user (json-server)
├── package.json
└── README.md
```

## Cách chạy

### Bước 1 — Cài thư viện (chỉ cần làm 1 lần)
```bash
npm install
```

### Bước 2 — Mở 2 terminal và chạy song song

**Terminal 1 — Chạy server fake:**
```bash
npm run server
```

**Terminal 2 — Chạy React app:**
```bash
npm start
```

Mở trình duyệt vào **http://localhost:3000**

---

## Tài khoản test sẵn có

| Username | Password |
|----------|----------|
| `admin`  | `123`    |

Hoặc tự **đăng ký tài khoản mới** ngay trên giao diện.

---

## Chức năng

- **Đăng nhập** — Nhập username + password, kiểm tra với database.json qua json-server
- **Đăng ký** — Tạo tài khoản mới với username, email, số điện thoại, password
- **Màn hình chào mừng** — Hiển thị thông tin user sau khi đăng nhập thành công
- **Đăng xuất** — Quay về form đăng nhập
