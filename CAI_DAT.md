# Hướng dẫn cài đặt môi trường

## Cách 1: Tự động (Khuyến nghị)

Chạy script tự động:

```bash
./setup-env.sh
```

Script sẽ cài đặt:
- ✅ Java 17
- ✅ Maven
- ✅ Docker
- ✅ PostgreSQL
- ✅ Tạo databases

**Lưu ý**: Script sẽ yêu cầu nhập mật khẩu sudo.

## Cách 2: Cài đặt thủ công từng phần

### 1. Cài Java 17

```bash
sudo apt update
sudo apt install -y openjdk-17-jdk

# Verify
java -version
```

### 2. Cài Maven

```bash
sudo apt install -y maven

# Verify
mvn -version
```

### 3. Cài Docker

```bash
# Cài Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
rm get-docker.sh

# Thêm user vào docker group
sudo usermod -aG docker $USER

# Logout và login lại, hoặc chạy:
newgrp docker

# Verify
docker --version
docker compose version
```

### 4. Cài PostgreSQL

```bash
sudo apt install -y postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify
psql --version
```

### 5. Tạo Databases

```bash
sudo -u postgres psql << EOF
CREATE DATABASE user_service_db;
CREATE DATABASE content_service_db;
CREATE DATABASE learning_path_service_db;
CREATE DATABASE assessment_service_db;
CREATE DATABASE enrollment_service_db;
CREATE DATABASE audit_log_db;
\q
EOF
```

## Verify tất cả

Sau khi cài đặt, chạy lệnh này để kiểm tra:

```bash
echo "Java: $(java -version 2>&1 | head -1)"
echo "Maven: $(mvn -version | head -1)"
echo "Docker: $(docker --version 2>&1 || echo 'Not installed')"
echo "PostgreSQL: $(psql --version 2>&1 || echo 'Not installed')"
echo "Node.js: $(node --version)"
```

## Sau khi cài đặt

1. **Nếu vừa cài Docker**: Logout và login lại để docker group có hiệu lực
2. **Chạy User Service**:
   ```bash
   cd services/user-service
   mvn spring-boot:run
   ```
3. **Test**: 
   ```bash
   curl http://localhost:8081/actuator/health
   ```

## Troubleshooting

### Lỗi "docker: command not found" sau khi cài
- Logout và login lại
- Hoặc chạy: `newgrp docker`

### Lỗi "permission denied" với Docker
```bash
sudo usermod -aG docker $USER
newgrp docker
```

### Lỗi PostgreSQL connection
```bash
# Kiểm tra PostgreSQL đang chạy
sudo systemctl status postgresql

# Start nếu chưa chạy
sudo systemctl start postgresql
```

