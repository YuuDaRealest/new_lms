# Enterprise LMS System - Microservices Architecture

Hệ thống LMS Enterprise với kiến trúc Microservices, tương tự SAP SuccessFactors Learning, Cornerstone OnDemand.

## 🚀 Quick Start

### Option 1: Local Development (Khuyến nghị cho development)

**Bước 1: Cài đặt dependencies**
```bash
# Chạy script tự động
chmod +x install.sh
./install.sh

# Hoặc cài thủ công (xem INSTALL.md)
```

**Bước 2: Chạy User Service**
```bash
cd services/user-service
mvn spring-boot:run
```

Service sẽ chạy tại: **http://localhost:8081**

**Bước 3: Test**
```bash
curl http://localhost:8081/actuator/health
```

### Option 2: Docker (Nếu đã cài Docker)

```bash
# Start infrastructure
docker compose up -d postgres-user kafka redis minio

# Build và start services
cd services/user-service
mvn clean package -DskipTests
docker build -t user-service .
docker run -p 8081:8081 user-service
```

## 📋 Prerequisites

- **Java 17+** - [Install Guide](./INSTALL.md)
- **Maven 3.9+** - [Install Guide](./INSTALL.md)
- **PostgreSQL 14+** (hoặc dùng H2 cho development) - [Install Guide](./INSTALL.md)
- **Node.js 18+** (cho frontend) - [Install Guide](./INSTALL.md)
- **Docker** (optional) - [Install Guide](./INSTALL.md)

## 🏗️ Kiến trúc tổng thể

```
┌─────────────────────────────────────────────────────────────────┐
│                    Presentation Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │Learner Portal│  │Manager Portal│  │ Admin Portal │          │
│  │   (React)    │  │   (React)    │  │   (React)    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS
                            │
┌─────────────────────────────────────────────────────────────────┐
│                      API Gateway Layer                           │
│              Spring Cloud Gateway / Kong                         │
│         (Authentication, Rate Limiting, Routing)                 │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │
┌─────────────────────────────────────────────────────────────────┐
│                    Core Microservices                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │User Service  │  │Content Service│ │Learning Path │          │
│  │(SCIM, RBAC)  │  │(SCORM/xAPI)   │ │  Service     │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │Assessment    │  │Enrollment    │  │Notification  │          │
│  │Service       │  │Service       │  │Service       │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│  ┌──────────────┐  ┌──────────────┐                            │
│  │Audit Log     │  │Analytics    │                            │
│  │Service       │  │Service      │                            │
│  └──────────────┘  └──────────────┘                            │
└─────────────────────────────────────────────────────────────────┘
                            │
                            │ Event Bus (Kafka/RabbitMQ)
                            │
┌─────────────────────────────────────────────────────────────────┐
│              Data & Analytics Layer                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │PostgreSQL    │  │Data Warehouse │  │BI Tools       │          │
│  │(Per Service)│  │(ClickHouse/  │  │(Metabase)     │          │
│  │              │  │Snowflake)    │  │               │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
```

## 📦 Microservices

### 1. **user-service** ✅
- User management với SCIM protocol
- Azure AD / LDAP synchronization
- RBAC (Role-Based Access Control)
- Hierarchical organization chart
- Dynamic groups
- **Port**: 8081

### 2. **content-service** ⏳
- SCORM 1.2 / 2004 / xAPI support
- Content versioning
- Metadata management
- Object storage integration (S3/MinIO)
- **Port**: 8082

### 3. **learning-path-service** ⏳
- Curricula management
- Prerequisite logic
- Auto-assignment (event-driven)
- Sequential/Elective courses
- **Port**: 8083

### 4. **assessment-service** ⏳
- Quiz engine
- Question bank
- Randomization
- Certification lifecycle
- Recertification automation
- **Port**: 8084

### 5. **enrollment-service** ⏳
- Enrollment management
- Progress tracking
- Transcript storage
- Event publishing to analytics
- **Port**: 8085

### 6. **notification-service** ⏳
- Email templates
- Slack/Teams integration
- Event-driven notifications
- User preferences
- **Port**: 8086

### 7. **audit-log-service** ⏳
- Immutable audit logs
- Compliance tracking
- GDPR support
- **Port**: 8087

### 8. **analytics-service** ⏳
- Data aggregation
- Reporting
- Skill gap analysis
- Predictive models
- **Port**: 8088

### 9. **api-gateway** ✅
- Request routing
- Authentication/Authorization
- Rate limiting
- Load balancing
- **Port**: 8080

## 🛠️ Tech Stack

### Backend
- **Language**: Java 17+
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+ (hoặc H2 cho dev)
- **Message Queue**: Apache Kafka / RabbitMQ
- **API Gateway**: Spring Cloud Gateway
- **Object Storage**: MinIO / AWS S3

### Frontend
- **Framework**: React 18
- **State Management**: Redux Toolkit / Zustand
- **UI Library**: Material-UI / Ant Design
- **Build Tool**: Vite

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **CI/CD**: Jenkins / GitLab CI
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK Stack

## 📚 Documentation

- [Installation Guide](./INSTALL.md) - Cài đặt dependencies
- [Quick Start Local](./QUICK_START_LOCAL.md) - Chạy local development
- [Setup Guide](./docs/SETUP.md) - Setup chi tiết
- [Architecture (C4 Model)](./docs/ARCHITECTURE.md) - Kiến trúc hệ thống
- [Services Specification](./docs/SERVICES.md) - Chi tiết từng service
- [API Specifications](./docs/API_SPEC.md) - API docs
- [Database Schema](./docs/DATABASE_SCHEMA.md) - Database schemas
- [Project Structure](./PROJECT_STRUCTURE.md) - Cấu trúc project

## 🎯 Khác biệt với Moodle

| Feature | Moodle | Enterprise LMS (This) |
|---------|--------|----------------------|
| Architecture | Monolithic | Microservices |
| Scalability | Limited | Horizontal scaling |
| Compliance | Basic | Full audit trail |
| Analytics | Basic reports | BI/Data warehouse |
| Integration | Plugins | API-first, SCIM |
| Certification | Manual | Automated lifecycle |
| Org Chart | Flat | Hierarchical |
| Auto-assignment | Limited | Event-driven |

## 👥 Team Structure

- **Backend 1**: User Service + IAM
- **Backend 2**: Content + Learning Path
- **Backend 3**: Enrollment + Assessment
- **Backend 4**: Notification + Audit Log
- **Frontend 2**: Learner/Manager/Admin Portals
- **DevOps**: CI/CD, Kubernetes, Monitoring

## 🚦 Development Status

- ✅ **User Service**: Hoàn chỉnh (SCIM, RBAC, Org Chart)
- ✅ **API Gateway**: Hoàn chỉnh
- ✅ **Documentation**: Hoàn chỉnh
- ⏳ **Content Service**: Đang phát triển
- ⏳ **Learning Path Service**: Đang phát triển
- ⏳ **Assessment Service**: Đang phát triển
- ⏳ **Enrollment Service**: Đang phát triển
- ⏳ **Notification Service**: Đang phát triển
- ⏳ **Audit Log Service**: Đang phát triển
- ⏳ **Analytics Service**: Đang phát triển
- ⏳ **Frontend**: Đang phát triển

## 📄 License

MIT
