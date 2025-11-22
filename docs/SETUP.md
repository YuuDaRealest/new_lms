# Setup Guide - Enterprise LMS

## Prerequisites

- Java 17+
- Maven 3.9+
- Docker & Docker Compose
- Node.js 18+ (for frontend)
- PostgreSQL 14+ (optional, if not using Docker)

## Quick Start with Docker

### 1. Start Infrastructure

```bash
# Start all infrastructure services (PostgreSQL, Kafka, Redis, MinIO)
docker-compose up -d postgres-user postgres-content kafka redis minio

# Wait for services to be ready (30-60 seconds)
docker-compose ps
```

### 2. Build and Start Services

```bash
# Build all services
cd services
for dir in */; do
  cd "$dir"
  mvn clean package -DskipTests
  cd ..
done

# Or build individually
cd services/user-service
mvn clean package -DskipTests
```

### 3. Start Services

#### Option A: Docker Compose (Recommended)
```bash
# From project root
docker-compose up -d
```

#### Option B: Manual Start
```bash
# Terminal 1 - API Gateway
cd services/api-gateway
mvn spring-boot:run

# Terminal 2 - User Service
cd services/user-service
mvn spring-boot:run

# Terminal 3 - Content Service
cd services/content-service
mvn spring-boot:run

# ... and so on for other services
```

### 4. Verify Services

```bash
# Check API Gateway
curl http://localhost:8080/actuator/health

# Check User Service
curl http://localhost:8081/actuator/health

# Check Content Service
curl http://localhost:8082/actuator/health
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend will be available at: http://localhost:3000

## Service Ports

| Service | Port | Health Check |
|---------|------|--------------|
| API Gateway | 8080 | http://localhost:8080/actuator/health |
| User Service | 8081 | http://localhost:8081/actuator/health |
| Content Service | 8082 | http://localhost:8082/actuator/health |
| Learning Path Service | 8083 | http://localhost:8083/actuator/health |
| Assessment Service | 8084 | http://localhost:8084/actuator/health |
| Enrollment Service | 8085 | http://localhost:8085/actuator/health |
| Notification Service | 8086 | http://localhost:8086/actuator/health |
| Audit Log Service | 8087 | http://localhost:8087/actuator/health |
| Analytics Service | 8088 | http://localhost:8088/actuator/health |

## Database Setup

Each service has its own database:

- `user_service_db` (port 5432)
- `content_service_db` (port 5433)
- `learning_path_service_db` (port 5434)
- `assessment_service_db` (port 5435)
- `enrollment_service_db` (port 5436)

## Environment Variables

### User Service
```bash
export AZURE_TENANT_ID=your-tenant-id
export AZURE_CLIENT_ID=your-client-id
export AZURE_CLIENT_SECRET=your-client-secret
export SCIM_BEARER_TOKEN=your-scim-token
```

### Content Service
```bash
export MINIO_ENDPOINT=http://localhost:9000
export MINIO_ACCESS_KEY=minioadmin
export MINIO_SECRET_KEY=minioadmin
```

### Notification Service
```bash
export SENDGRID_API_KEY=your-sendgrid-key
export SLACK_WEBHOOK_URL=your-slack-webhook
```

## Development Workflow

1. **Start Infrastructure**: `docker-compose up -d postgres-user kafka redis`
2. **Start Service**: `cd services/user-service && mvn spring-boot:run`
3. **Make Changes**: Edit code
4. **Restart Service**: Stop and restart with `mvn spring-boot:run`
5. **Test**: Use Postman or curl to test APIs

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
lsof -i :8080

# Kill process
kill -9 <PID>
```

### Database Connection Error
- Check PostgreSQL is running: `docker ps | grep postgres`
- Check connection string in `application.yml`
- Verify database exists: `psql -U postgres -l`

### Kafka Connection Error
- Check Kafka is running: `docker ps | grep kafka`
- Check Kafka logs: `docker logs lms_kafka`
- Verify Kafka is ready: `docker exec lms_kafka kafka-broker-api-versions --bootstrap-server localhost:9092`

## Next Steps

1. Seed initial data (see `docs/SEED_DATA.md`)
2. Configure Azure AD integration
3. Set up monitoring (Prometheus + Grafana)
4. Configure CI/CD pipeline

