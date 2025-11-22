# 🚀 Hướng dẫn chạy toàn bộ project

## ⚡ Cách nhanh nhất (Khuyến nghị)

Chạy một lệnh duy nhất để khởi động tất cả services:

```bash
./start-all.sh
```

Script này sẽ tự động:
- ✅ Kiểm tra Java, Maven, Node.js đã cài đặt chưa
- ✅ Kiểm tra các ports có đang được sử dụng không
- ✅ Build và chạy tất cả Java microservices
- ✅ Chạy NestJS backend
- ✅ Chạy Next.js frontend

**Dừng tất cả services:** Nhấn `Ctrl+C` hoặc chạy:
```bash
./stop-all.sh
```

---

## 📋 Danh sách Services và Ports

| Service | Port | URL | Mô tả |
|---------|------|-----|-------|
| **API Gateway** | 8080 | http://localhost:8080 | Gateway cho tất cả services |
| **User Service** | 8081 | http://localhost:8081 | Quản lý users, roles, departments |
| **Content Service** | 8082 | http://localhost:8082 | Quản lý courses, lessons, SCORM |
| **Learning Path Service** | 8083 | http://localhost:8083 | Quản lý learning paths |
| **Enrollment Service** | 8085 | http://localhost:8085 | Quản lý enrollments |
| **Survey Service** | 8086 | http://localhost:8086 | Quản lý surveys |
| **NestJS Backend** | 3000 | http://localhost:3000/api | Backend API chính |
| **Next.js Frontend** | 3001 | http://localhost:3001 | Frontend application |

---

## 🔧 Chạy thủ công từng service

Nếu muốn chạy từng service riêng lẻ, mở các terminal khác nhau:

### 1. Infrastructure (Docker - Tùy chọn)

Nếu dùng PostgreSQL, Kafka, Redis, MinIO:

```bash
docker compose up -d postgres-user kafka redis minio
```

### 2. Java Microservices

Mỗi service cần một terminal riêng:

**Terminal 1 - User Service:**
```bash
cd services/user-service
mvn spring-boot:run
```

**Terminal 2 - Content Service:**
```bash
cd services/content-service
mvn spring-boot:run
```

**Terminal 3 - Learning Path Service:**
```bash
cd services/learning-path-service
mvn spring-boot:run
```

**Terminal 4 - Enrollment Service:**
```bash
cd services/enrollment-service
mvn spring-boot:run
```

**Terminal 5 - Survey Service:**
```bash
cd services/survey-service
mvn spring-boot:run
```

**Terminal 6 - API Gateway:**
```bash
cd services/api-gateway
mvn spring-boot:run
```

### 3. NestJS Backend

```bash
cd backend
npm install  # Lần đầu tiên
npm run start:dev
```

### 4. Next.js Frontend

```bash
cd frontend
npm install  # Lần đầu tiên
npm run dev
```

---

## 🧪 Kiểm tra Services đã chạy

### Test Java Services:
```bash
curl http://localhost:8081/actuator/health
curl http://localhost:8082/actuator/health
curl http://localhost:8083/actuator/health
```

### Test NestJS Backend:
```bash
curl http://localhost:3000/api
```

### Test Frontend:
Mở browser: http://localhost:3001

---

## 📝 Xem Logs

### Logs của các services (nếu dùng start-all.sh):
```bash
# Java Services
tail -f /tmp/user-service.log
tail -f /tmp/content-service.log
tail -f /tmp/learning-path-service.log

# NestJS Backend
tail -f /tmp/nestjs-backend.log

# Next.js Frontend
tail -f /tmp/nextjs-frontend.log
```

### Nếu chạy thủ công:
Logs sẽ hiển thị trực tiếp trong terminal.

---

## 🛑 Dừng Services

### Dừng tự động:
```bash
./stop-all.sh
```

### Dừng thủ công:

**Tìm process đang chạy:**
```bash
# Tìm process trên port 8081
sudo lsof -i :8081

# Hoặc
netstat -tulpn | grep :8081
```

**Kill process:**
```bash
kill <PID>
# Hoặc kill force
kill -9 <PID>
```

**Dừng tất cả Java services:**
```bash
pkill -f "spring-boot:run"
```

**Dừng tất cả Node.js services:**
```bash
pkill -f node
```

---

## ⚠️ Troubleshooting

### Port đã được sử dụng
```bash
# Tìm và kill process
sudo lsof -i :8081
kill -9 <PID>
```

### Database connection failed
- Nếu dùng PostgreSQL: Kiểm tra PostgreSQL đang chạy
  ```bash
  sudo systemctl status postgresql
  sudo systemctl start postgresql
  ```
- Hoặc dùng H2 (không cần setup): Sửa `application.yml` để dùng H2

### Maven build failed
```bash
# Clean và rebuild
mvn clean install -DskipTests
```

### Node modules issues
```bash
# Xóa và reinstall
rm -rf node_modules package-lock.json
npm install
```

---

## 📚 Tài liệu tham khảo

- [COMMANDS.md](./COMMANDS.md) - Danh sách đầy đủ các lệnh
- [README.md](./README.md) - Tổng quan project
- [RUN_PROJECT.md](./RUN_PROJECT.md) - Hướng dẫn chi tiết
- [INSTALL.md](./INSTALL.md) - Cài đặt dependencies

---

## 💡 Tips

1. **Lần đầu chạy:** Có thể mất vài phút để build tất cả services
2. **Kiểm tra logs:** Nếu service không chạy, kiểm tra logs để xem lỗi
3. **Port conflicts:** Đảm bảo các ports không bị chiếm dụng
4. **Dependencies:** Đảm bảo đã cài Java 17+, Maven, Node.js 18+

---

## ✅ Checklist trước khi chạy

- [ ] Java 17+ đã cài đặt (`java -version`)
- [ ] Maven đã cài đặt (`mvn -version`)
- [ ] Node.js 18+ đã cài đặt (`node --version`)
- [ ] Docker đã cài đặt (nếu dùng PostgreSQL/Kafka) (`docker --version`)
- [ ] Các ports 3000, 3001, 8080-8086 không bị chiếm dụng
- [ ] Đã cài đặt dependencies cho backend (`cd backend && npm install`)
- [ ] Đã cài đặt dependencies cho frontend (`cd frontend && npm install`)

---

Chúc bạn code vui vẻ! 🎉

