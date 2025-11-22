# Microservices Detailed Specification

## 1. User Service (`user-service`)

### Responsibilities
- User lifecycle management
- SCIM protocol implementation (v2.0)
- Azure AD / LDAP synchronization
- RBAC (Role-Based Access Control)
- Hierarchical organization chart
- Dynamic group management
- Skill/Competency tracking

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Security**: Spring Security, OAuth2
- **SCIM**: SCIM 2.0 protocol
- **Integration**: Azure AD Graph API, LDAP

### Key Components

#### 1.1 User Management
```java
@RestController
@RequestMapping("/api/v1/users")
public class UserController {
    // CRUD operations
    // Search & filter
    // Bulk operations
}
```

#### 1.2 SCIM Endpoints
```
GET    /scim/v2/Users
POST   /scim/v2/Users
GET    /scim/v2/Users/{id}
PUT    /scim/v2/Users/{id}
PATCH  /scim/v2/Users/{id}
DELETE /scim/v2/Users/{id}
```

#### 1.3 Organization Chart
- Hierarchical structure (CEO → VP → Director → Manager → Staff)
- Multi-tenant support
- Department management
- Location/Region support

#### 1.4 RBAC
- Roles: Admin, Manager, Learner, Instructor
- Permissions: Fine-grained access control
- Role inheritance
- Dynamic permission assignment

#### 1.5 Dynamic Groups
- Rule-based group creation
- Auto-assignment based on:
  - Department
  - Role
  - Location
  - Custom attributes

### Database Schema
```sql
-- Core tables
users
roles
permissions
role_permissions
user_roles
departments
organizations
user_organizations
groups
group_members
user_skills
competencies
```

### Events Published
- `user.created`
- `user.updated`
- `user.deleted`
- `user.role.changed`
- `user.department.changed`

---

## 2. Content Service (`content-service`)

### Responsibilities
- SCORM 1.2 / 2004 / xAPI content management
- Content versioning
- Metadata management
- Content delivery
- Object storage integration

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Storage**: MinIO / AWS S3
- **SCORM**: SCORM Cloud SDK / Custom parser

### Key Components

#### 2.1 Content Upload
- SCORM package (.zip) upload
- Automatic manifest parsing
- Version creation
- Metadata extraction

#### 2.2 Content Versioning
- Semantic versioning (v1.0.0, v1.1.0, v2.0.0)
- Version history
- Rollback capability
- A/B testing support

#### 2.3 Content Delivery
- Signed URLs for secure access
- CDN integration
- Streaming support for videos
- Offline content support

### Database Schema
```sql
content_packages
content_versions
content_metadata
scorm_manifests
scorm_activities
content_permissions
content_tags
```

### API Endpoints
```
POST   /api/v1/content/upload
GET    /api/v1/content/{id}
GET    /api/v1/content/{id}/versions
POST   /api/v1/content/{id}/versions
GET    /api/v1/content/{id}/launch
GET    /api/v1/content/{id}/download
```

### Events Published
- `content.uploaded`
- `content.version.created`
- `content.published`

---

## 3. Learning Path Service (`learning-path-service`)

### Responsibilities
- Curricula/Program management
- Prerequisite logic
- Auto-assignment engine
- Sequential/Elective course management
- Completion tracking

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Event**: Kafka Consumer
- **Rule Engine**: Drools / Custom

### Key Components

#### 3.1 Learning Path Management
- Create/Update/Delete learning paths
- Course sequencing
- Prerequisite definition
- Elective course selection

#### 3.2 Auto-Assignment Engine
- Event-driven assignment
- Rule-based assignment:
  - On user creation
  - On role change
  - On department change
  - On promotion
- Scheduled assignments

#### 3.3 Prerequisite Engine
- Dependency graph
- Parallel execution support
- Conditional prerequisites

### Database Schema
```sql
learning_paths
learning_path_courses
course_prerequisites
path_assignments
path_completions
assignment_rules
```

### API Endpoints
```
GET    /api/v1/learning-paths
POST   /api/v1/learning-paths
GET    /api/v1/learning-paths/{id}
PUT    /api/v1/learning-paths/{id}
POST   /api/v1/learning-paths/{id}/assign
GET    /api/v1/learning-paths/me
```

### Events Consumed
- `user.created`
- `user.role.changed`
- `user.department.changed`

### Events Published
- `learning-path.assigned`
- `learning-path.completed`

---

## 4. Assessment Service (`assessment-service`)

### Responsibilities
- Quiz/Exam creation
- Question bank management
- Question randomization
- Certification lifecycle
- Recertification automation
- Proctoring integration

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Question Types**: Multiple choice, True/False, Short answer, Essay, File upload

### Key Components

#### 4.1 Quiz Engine
- Question bank
- Question pools
- Randomization algorithms
- Adaptive testing
- Time limits
- Attempt limits

#### 4.2 Certification Management
- Certificate generation
- Expiration tracking
- Recertification workflows
- Digital signatures
- Certificate templates

#### 4.3 Scoring Engine
- Automatic scoring
- Manual grading
- Partial credit
- Weighted questions
- Pass/fail thresholds

### Database Schema
```sql
quizzes
questions
question_options
question_banks
quiz_attempts
quiz_responses
certifications
certification_records
recertification_rules
```

### API Endpoints
```
GET    /api/v1/quizzes
POST   /api/v1/quizzes
GET    /api/v1/quizzes/{id}
POST   /api/v1/quizzes/{id}/attempt
GET    /api/v1/certifications
POST   /api/v1/certifications/{id}/issue
```

### Events Published
- `quiz.completed`
- `certification.issued`
- `certification.expiring`
- `certification.expired`

---

## 5. Enrollment Service (`enrollment-service`)

### Responsibilities
- Course enrollment
- Progress tracking
- Transcript management
- Completion certificates
- Event publishing

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Event**: Kafka Producer

### Key Components

#### 5.1 Enrollment Management
- Self-enrollment
- Manager enrollment
- Bulk enrollment
- Waitlist management
- Enrollment approval workflow

#### 5.2 Progress Tracking
- Lesson completion
- Time spent tracking
- SCORM progress sync
- Progress percentage calculation

#### 5.3 Transcript
- Complete learning history
- Certifications
- Skills acquired
- Competency levels

### Database Schema
```sql
enrollments
enrollment_history
user_progress
lesson_completions
transcripts
transcript_items
```

### API Endpoints
```
POST   /api/v1/enrollments
GET    /api/v1/enrollments/me
GET    /api/v1/enrollments/{id}/progress
POST   /api/v1/enrollments/{id}/complete
GET    /api/v1/transcripts/{userId}
```

### Events Published
- `enrollment.created`
- `enrollment.completed`
- `course.completed`
- `lesson.completed`

---

## 6. Notification Service (`notification-service`)

### Responsibilities
- Email notifications
- Slack/Teams integration
- SMS notifications (optional)
- Notification templates
- User preferences
- Event-driven notifications

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+
- **Event**: Kafka Consumer
- **Email**: SendGrid / AWS SES
- **Slack**: Slack API
- **Teams**: Microsoft Graph API

### Key Components

#### 6.1 Template Engine
- Email templates (HTML/Text)
- Variable substitution
- Multi-language support
- Branding customization

#### 6.2 Notification Channels
- Email
- Slack
- Microsoft Teams
- SMS (Twilio)
- In-app notifications

#### 6.3 User Preferences
- Notification settings per channel
- Frequency control
- Quiet hours
- Digest mode

### Database Schema
```sql
notification_templates
notification_channels
user_notification_preferences
notification_logs
notification_queue
```

### Events Consumed
- `user.created`
- `enrollment.created`
- `course.completed`
- `certification.expiring`
- `learning-path.assigned`

---

## 7. Audit Log Service (`audit-log-service`)

### Responsibilities
- Immutable audit logs
- Compliance tracking
- GDPR support
- Data retention policies
- Audit report generation

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: PostgreSQL 14+ (with append-only tables)
- **Alternative**: Elasticsearch for search

### Key Components

#### 7.1 Audit Logging
- All user actions
- Data access logs
- System events
- API calls
- Data modifications

#### 7.2 Compliance
- GDPR compliance
- SOX compliance
- HIPAA compliance (if healthcare)
- Data retention policies

### Database Schema
```sql
audit_logs (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT,
  action VARCHAR(100),
  resource_type VARCHAR(50),
  resource_id BIGINT,
  old_value JSONB,
  new_value JSONB,
  ip_address INET,
  user_agent TEXT,
  timestamp TIMESTAMP DEFAULT NOW(),
  -- Append-only, no UPDATE/DELETE
)
```

### API Endpoints
```
POST   /api/v1/audit-logs (internal only)
GET    /api/v1/audit-logs (admin only)
GET    /api/v1/audit-logs/export
```

---

## 8. Analytics Service (`analytics-service`)

### Responsibilities
- Data aggregation
- Reporting
- Skill gap analysis
- Predictive analytics
- Dashboard data

### Technology Stack
- **Framework**: Spring Boot 3.x
- **Database**: ClickHouse / Snowflake / PostgreSQL
- **Event**: Kafka Consumer
- **BI Tools**: Metabase / PowerBI integration

### Key Components

#### 8.1 Data Aggregation
- Real-time aggregation
- Batch processing
- ETL pipelines
- Data warehouse sync

#### 8.2 Reporting
- Pre-built reports
- Custom report builder
- Scheduled reports
- Export capabilities

#### 8.3 Analytics
- Completion rates
- Time to complete
- Skill gap analysis
- Learning effectiveness
- ROI calculations

### Database Schema
```sql
analytics_events
user_learning_stats
course_completion_stats
skill_gap_analysis
learning_effectiveness
```

### API Endpoints
```
GET    /api/v1/analytics/dashboard
GET    /api/v1/analytics/reports
POST   /api/v1/analytics/reports
GET    /api/v1/analytics/skill-gaps
```

---

## 9. API Gateway (`api-gateway`)

### Responsibilities
- Request routing
- Authentication/Authorization
- Rate limiting
- Load balancing
- Circuit breaker
- Request/Response transformation

### Technology Stack
- **Framework**: Spring Cloud Gateway
- **Service Discovery**: Eureka / Consul
- **Security**: OAuth2, JWT

### Configuration
```yaml
spring:
  cloud:
    gateway:
      routes:
        - id: user-service
          uri: lb://user-service
          predicates:
            - Path=/api/v1/users/**
        - id: content-service
          uri: lb://content-service
          predicates:
            - Path=/api/v1/content/**
```

