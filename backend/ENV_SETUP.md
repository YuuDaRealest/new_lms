# 🔧 Cấu hình Backend Environment

## Vấn đề
Backend không thể kết nối database PostgreSQL vì thiếu file `.env` hoặc thông tin database không đúng.

## Giải pháp

### Cách 1: Tạo file .env (Khuyến nghị nếu có PostgreSQL)

Tạo file `.env` trong thư mục `backend/`:

```bash
cd backend
cat > .env << 'EOF'
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=lms_db

# Server Configuration
PORT=3002
NODE_ENV=development
FRONTEND_URL=http://localhost:3001

# JWT Configuration
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRES_IN=7d
EOF
```

**Lưu ý:** Thay đổi `DB_PASSWORD` nếu PostgreSQL của bạn dùng password khác.

### Cách 2: Dùng H2 Database (Đơn giản hơn - không cần PostgreSQL)

Nếu chưa có PostgreSQL hoặc muốn test nhanh, có thể dùng H2 database (in-memory).

1. Cài đặt H2:
```bash
cd backend
npm install h2 --save
```

2. Sửa `backend/src/config/database.config.ts` để hỗ trợ H2 khi không có PostgreSQL.

## Kiểm tra PostgreSQL

Nếu dùng PostgreSQL, đảm bảo:
1. PostgreSQL đang chạy:
```bash
sudo systemctl status postgresql
```

2. Tạo database:
```bash
sudo -u postgres psql
CREATE DATABASE lms_db;
\q
```

3. Kiểm tra password:
```bash
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
```

## Sau khi cấu hình xong

Restart backend:
```bash
cd backend
npm run start:dev
```

Backend sẽ chạy tại: http://localhost:3002/api

