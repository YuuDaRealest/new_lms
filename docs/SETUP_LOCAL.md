# Setup Guide - Local Development (Without Docker)

Hướng dẫn setup để phát triển local mà không cần Docker.

## Prerequisites

- Java 17+
- Maven 3.9+
- PostgreSQL 14+ (hoặc có thể dùng H2 cho development)
- Node.js 18+ (cho frontend)

## Option 1: Setup với PostgreSQL (Recommended)

### 1. Cài đặt PostgreSQL

#### Ubuntu/Debian:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

#### Tạo databases:
```bash
sudo -u postgres psql

# Trong psql shell:
CREATE DATABASE user_service_db;
CREATE DATABASE content_service_db;
CREATE DATABASE learning_path_service_db;
CREATE DATABASE assessment_service_db;
CREATE DATABASE enrollment_service_db;
CREATE DATABASE audit_log_db;

# Tạo user (nếu cần)
CREATE USER lms_user WITH PASSWORD 'lms_password';
GRANT ALL PRIVILEGES ON DATABASE user_service_db TO lms_user;
GRANT ALL PRIVILEGES ON DATABASE content_service_db TO lms_user;
# ... repeat for other databases

\q
```

### 2. Cài đặt Kafka (Optional - có thể skip nếu chưa cần)

#### Download Kafka:
```bash
wget https://downloads.apache.org/kafka/2.13-3.6.0/kafka_2.13-3.6.0.tgz
tar -xzf kafka_2.13-3.6.0.tgz
cd kafka_2.13-3.6.0
```

#### Start Zookeeper:
```bash
bin/zookeeper-server-start.sh config/zookeeper.properties
```

#### Start Kafka (terminal mới):
```bash
cd kafka_2.13-3.6.0
bin/kafka-server-start.sh config/server.properties
```

### 3. Cài đặt Redis (Optional)

#### Ubuntu/Debian:
```bash
sudo apt install redis-server
sudo systemctl start redis
sudo systemctl enable redis
```

### 4. Cấu hình Services

#### User Service:
```bash
cd services/user-service
```

Sửa `src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/user_service_db
    username: postgres
    password: postgres
  
  kafka:
    bootstrap-servers: localhost:9092
    # Hoặc comment out nếu chưa có Kafka
```

#### Chạy User Service:
```bash
mvn clean package -DskipTests
mvn spring-boot:run
```

Service sẽ chạy tại: http://localhost:8081

### 5. Test Service

```bash
# Health check
curl http://localhost:8081/actuator/health

# API Gateway (nếu đã start)
curl http://localhost:8080/actuator/health
```

## Option 2: Setup với H2 In-Memory Database (Simplest)

Nếu không muốn setup PostgreSQL, có thể dùng H2 in-memory database cho development.

### 1. Sửa User Service pom.xml

Thêm dependency:
```xml
<dependency>
    <groupId>com.h2database</groupId>
    <artifactId>h2</artifactId>
    <scope>runtime</scope>
</dependency>
```

### 2. Sửa application.yml

```yaml
spring:
  datasource:
    url: jdbc:h2:mem:userdb
    driver-class-name: org.h2.Driver
    username: sa
    password: 
  
  h2:
    console:
      enabled: true
      path: /h2-console
  
  jpa:
    hibernate:
      ddl-auto: create-drop
    database-platform: org.hibernate.dialect.H2Dialect
```

### 3. Access H2 Console

Sau khi start service:
- URL: http://localhost:8081/h2-console
- JDBC URL: `jdbc:h2:mem:userdb`
- Username: `sa`
- Password: (để trống)

## Option 3: Cài đặt Docker (Nếu muốn dùng Docker)

### Ubuntu/Debian:
```bash
# Cài đặt Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Thêm user vào docker group
sudo usermod -aG docker $USER
newgrp docker

# Cài đặt Docker Compose
sudo apt install docker-compose-plugin

# Hoặc dùng Docker Compose V2 (khuyến nghị)
# Docker Compose V2 đã được tích hợp vào Docker CLI
```

### Verify:
```bash
docker --version
docker compose version
```

### Sau đó chạy:
```bash
# Dùng docker compose (không có dấu gạch ngang)
docker compose up -d postgres-user kafka redis minio
```

## Development Workflow

### 1. Start Infrastructure Services

```bash
# Terminal 1 - PostgreSQL (nếu chưa chạy)
sudo systemctl start postgresql

# Terminal 2 - Kafka (nếu cần)
cd kafka_2.13-3.6.0
bin/zookeeper-server-start.sh config/zookeeper.properties

# Terminal 3 - Kafka Server
cd kafka_2.13-3.6.0
bin/kafka-server-start.sh config/server.properties

# Terminal 4 - Redis (nếu cần)
redis-server
```

### 2. Start Application Services

```bash
# Terminal 5 - User Service
cd services/user-service
mvn spring-boot:run

# Terminal 6 - API Gateway
cd services/api-gateway
mvn spring-boot:run
```

### 3. Hot Reload với Spring Boot DevTools

Thêm vào `pom.xml`:
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-devtools</artifactId>
    <scope>runtime</scope>
    <optional>true</optional>
</dependency>
```

## Troubleshooting

### Port đã được sử dụng:
```bash
# Tìm process đang dùng port
sudo lsof -i :8081

# Kill process
kill -9 <PID>
```

### Database connection error:
```bash
# Kiểm tra PostgreSQL đang chạy
sudo systemctl status postgresql

# Kiểm tra connection
psql -U postgres -d user_service_db -h localhost
```

### Kafka connection error:
- Đảm bảo Zookeeper đã start trước
- Kiểm tra port 9092 không bị block
- Xem logs: `tail -f logs/server.log`

## Next Steps

1. Tạo các service còn lại
2. Setup frontend
3. Test integration giữa các services
4. Setup monitoring (Prometheus + Grafana)

