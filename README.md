# Hướng dẫn Test API Session-Cookie

## � Các Endpoint có sẵn

| Phương thức | Đường dẫn | Mô tả | Cần đăng nhập |
|-------------|-----------|-------|---------------|
| POST | `/auth/register` | Đăng ký tài khoản mới | Không |
| POST | `/auth/login` | Đăng nhập | Không |
| GET | `/auth/profile` | Xem thông tin cá nhân | Có |
| POST | `/auth/logout` | Đăng xuất | Có |

## 🚀 Cách Test đơn giản

### Bước 1: Khởi động server
```bash
node app.js
```

### Bước 2: Test bằng Postman 

#### 1. Đăng ký tài khoản mới
- **URL:** `POST http://localhost:3000/auth/register`
- **Body (JSON):**

```json
{
  "username": "testuser1",
  "password": "123456"
}
```
- **Kết quả thành công:** `{"message": "User registered successfully!"}`

#### 2. Đăng nhập
- **URL:** `POST http://localhost:3000/auth/login`
- **Body (JSON):**
```json
{
  "username": "testuser1",
  "password": "123456"
}
```
- **Kết quả thành công:** `{"message": "Login successful!"}`
- **⚠️ Lưu ý:** Sau khi đăng nhập thành công, cookie session sẽ được tự động lưu

#### 3. Xem profile (Cần đăng nhập trước)
- **URL:** `GET http://localhost:3000/auth/profile`
- **Kết quả thành công:**
```json
{
  "_id": "user_id",
  "username": "testuser1"
}
```

#### 4. Đăng xuất
- **URL:** `POST http://localhost:3000/auth/logout`
- **Kết quả thành công:** `{"message": "Logout successful!"}`

## 📊 Dữ liệu test mẫu

### Tài khoản test:
```json
{
  "username": "admin",
  "password": "admin123"
}

{
  "username": "user1", 
  "password": "password123"
}


## ❌ Các trường hợp lỗi

### Đăng ký:
- **Trùng tên:** `{"error": "User registration failed"}`
- **Thiếu thông tin:** `{"error": "User registration failed"}`

### Đăng nhập:
- **Sai mật khẩu:** `{"error": "Invalid username or password"}`
- **Tài khoản không tồn tại:** `{"error": "Invalid username or password"}`

### Xem profile:
- **Chưa đăng nhập:** `{"error": "Unauthorized"}`

## 🔍 Thứ tự test

1. **Đăng ký** tài khoản mới
2. **Đăng nhập** với tài khoản vừa tạo  
3. **Xem profile** (sẽ thành công vì đã đăng nhập)
4. **Đăng xuất**
5. **Thử xem profile lại** (sẽ bị lỗi vì đã đăng xuất)

## 🍪 Session & Cookie

- Session được lưu trong MongoDB
- Cookie tự động được quản lý bởi trình duyệt/Postman
- Session hết hạn sau 1 giờ
- Khi đăng xuất, session bị xóa hoàn toàn