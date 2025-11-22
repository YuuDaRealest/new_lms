# 🔧 Sửa lỗi Database Connection

## Vấn đề hiện tại
Backend không thể kết nối PostgreSQL vì lỗi authentication.

## Giải pháp nhanh

### Bước 1: Kiểm tra và sửa password PostgreSQL

```bash
# Kiểm tra PostgreSQL đang chạy
sudo systemctl status postgresql

# Đặt lại password cho user postgres
sudo -u postgres psql
ALTER USER postgres PASSWORD 'postgres';
\q
```

### Bước 2: Tạo database (nếu chưa có)

```bash
sudo -u postgres psql
CREATE DATABASE lms_db;
\q
```

### Bước 3: Kiểm tra file .env

File `.env` đã được tạo tại `backend/.env`. Kiểm tra:
```bash
cd backend
cat .env
```

Nếu password PostgreSQL của bạn khác, sửa trong file `.env`:
```
DB_PASSWORD=your-actual-password
```

### Bước 4: Restart backend

```bash
cd backend
# Kill process cũ
pkill -f "nest start"

# Start lại
npm run start:dev
```

## Kiểm tra backend đã chạy

Sau khi restart, kiểm tra:
```bash
# Kiểm tra port
lsof -i :3002

# Test API
curl http://localhost:3002/api
```

## Alternative: Dùng H2 Database (nếu không muốn setup PostgreSQL)

Nếu muốn test nhanh mà không cần PostgreSQL, có thể sửa `database.config.ts` để dùng H2 database (in-memory).

