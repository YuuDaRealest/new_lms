# API Specification

## Base URL
```
http://localhost:3000/api
```

## Authentication
All protected endpoints require JWT token in header:
```
Authorization: Bearer <token>
```

---

## Auth Service

### POST /auth/login
Manual login
```json
Request:
{
  "username": "string",
  "password": "string"
}

Response:
{
  "access_token": "string",
  "user": {
    "id": 1,
    "username": "string",
    "email": "string",
    "role": {...},
    "department": {...}
  }
}
```

### POST /auth/login/ad
AD login
```json
Request:
{
  "username": "string",
  "password": "string"
}
```

### POST /auth/login/iam
IAM SailPoint login
```json
Request:
{
  "iam_token": "string"
}
```

### POST /auth/refresh
Refresh token
```json
Request:
{
  "refresh_token": "string"
}
```

---

## User Service

### GET /users
Get all users (admin only)
```json
Response:
{
  "data": [
    {
      "id": 1,
      "username": "string",
      "email": "string",
      "role": {...},
      "department": {...}
    }
  ],
  "total": 100
}
```

### GET /users/:id
Get user by ID

### POST /users
Create user (admin only)
```json
Request:
{
  "username": "string",
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "roleId": 1,
  "departmentId": 1,
  "authMethod": "manual" | "ad" | "iam"
}
```

### PUT /users/:id
Update user

### DELETE /users/:id
Delete user

### GET /users/me
Get current user profile

### PUT /users/me
Update current user profile

---

## Role & Organization Service

### GET /roles
Get all roles
```json
Response:
{
  "data": [
    {
      "id": 1,
      "name": "Developer",
      "code": "DEV",
      "description": "string"
    }
  ]
}
```

### GET /departments
Get all departments

### POST /roles
Create role (admin only)

### POST /departments
Create department (admin only)

---

## Learning Path Service

### GET /learning-paths
Get all learning paths
```json
Response:
{
  "data": [
    {
      "id": 1,
      "roleId": 1,
      "role": {...},
      "name": "string",
      "description": "string",
      "skills": [
        {
          "id": 1,
          "name": "string",
          "courses": [...]
        }
      ]
    }
  ]
}
```

### GET /learning-paths/role/:roleId
Get learning path by role

### GET /learning-paths/me
Get current user's learning path

### POST /learning-paths
Create learning path (admin only)

---

## Course Service

### GET /courses
Get all courses
```json
Query params:
- skillId?: number
- roleId?: number
- search?: string

Response:
{
  "data": [
    {
      "id": 1,
      "title": "string",
      "description": "string",
      "code": "string",
      "skill": {...},
      "instructor": {...},
      "lessons": [...],
      "quizzes": [...],
      "enrollmentCount": 10
    }
  ]
}
```

### GET /courses/:id
Get course by ID with full details

### POST /courses
Create course (admin/instructor)

### PUT /courses/:id
Update course

### DELETE /courses/:id
Delete course

### POST /courses/:id/enroll
Enroll in course
```json
Response:
{
  "enrollment": {...},
  "message": "Enrolled successfully"
}
```

### GET /courses/me
Get my enrolled courses

---

## Lesson Service

### GET /lessons/:id
Get lesson by ID
```json
Response:
{
  "id": 1,
  "title": "string",
  "contentType": "text" | "video" | "scorm",
  "content": "string",
  "videoUrl": "string",
  "scormPackage": {...},
  "course": {...}
}
```

### POST /lessons
Create lesson

### PUT /lessons/:id
Update lesson

### POST /lessons/:id/complete
Mark lesson as complete
```json
Request:
{
  "timeSpentMinutes": 30,
  "scormData": {} // Optional for SCORM
}
```

---

## SCORM Service

### POST /scorm/upload
Upload SCORM package
```json
Request: multipart/form-data
- file: File (.zip)
- courseId: number
- lessonId?: number

Response:
{
  "package": {
    "id": 1,
    "packageName": "string",
    "manifestData": {...}
  }
}
```

### GET /scorm/:id/launch
Get SCORM launch URL
```json
Response:
{
  "launchUrl": "/scorm/player?id=1&userId=1"
}
```

### POST /scorm/:id/save
Save SCORM progress
```json
Request:
{
  "userId": 1,
  "lessonId": 1,
  "data": {
    "cmi.core.lesson_status": "completed",
    "cmi.core.score.raw": 100
  }
}
```

---

## Quiz Service

### GET /quizzes/:id
Get quiz by ID with questions
```json
Response:
{
  "id": 1,
  "title": "string",
  "description": "string",
  "passingScore": 70,
  "timeLimitMinutes": 30,
  "maxAttempts": 3,
  "questions": [
    {
      "id": 1,
      "questionText": "string",
      "questionType": "multiple_choice",
      "options": [
        {"text": "A", "isCorrect": true},
        {"text": "B", "isCorrect": false}
      ],
      "points": 1
    }
  ]
}
```

### POST /quizzes
Create quiz

### POST /quizzes/:id/submit
Submit quiz attempt
```json
Request:
{
  "answers": {
    "1": "A",
    "2": "B",
    "3": "True"
  }
}

Response:
{
  "attempt": {
    "id": 1,
    "score": 85,
    "percentage": 85,
    "passed": true
  }
}
```

### GET /quizzes/:id/attempts
Get my quiz attempts

---

## Survey Service

### GET /surveys/:id
Get survey by ID
```json
Response:
{
  "id": 1,
  "title": "string",
  "description": "string",
  "questions": [
    {
      "id": 1,
      "questionText": "string",
      "questionType": "rating" | "text" | "choice",
      "options": [] // For choice type
    }
  ]
}
```

### POST /surveys/:id/submit
Submit survey response
```json
Request:
{
  "responses": {
    "1": 5, // Rating
    "2": "Good course", // Text
    "3": "A" // Choice
  }
}

Response:
{
  "message": "Survey submitted successfully"
}
```

---

## Progress Tracking Service

### GET /progress/me
Get my overall progress
```json
Response:
{
  "totalCourses": 10,
  "completedCourses": 3,
  "inProgressCourses": 5,
  "learningPathProgress": {
    "pathId": 1,
    "completedSkills": 2,
    "totalSkills": 5,
    "percentage": 40
  }
}
```

### GET /progress/course/:courseId
Get course progress
```json
Response:
{
  "courseId": 1,
  "progressPercentage": 65,
  "completedLessons": 5,
  "totalLessons": 8,
  "lessons": [
    {
      "lessonId": 1,
      "isCompleted": true,
      "completedAt": "2024-01-01T00:00:00Z",
      "timeSpentMinutes": 30
    }
  ]
}
```

### GET /progress/history
Get learning history
```json
Response:
{
  "data": [
    {
      "id": 1,
      "course": {...},
      "lesson": {...},
      "completedAt": "2024-01-01T00:00:00Z",
      "timeSpentMinutes": 30
    }
  ]
}
```

---

## Dashboard

### GET /dashboard
Get dashboard data for current user
```json
Response:
{
  "user": {...},
  "role": {...},
  "department": {...},
  "learningPath": {
    "id": 1,
    "name": "string",
    "skills": [...]
  },
  "enrolledCourses": [...],
  "recentActivity": [...],
  "progress": {
    "overallPercentage": 45,
    "completedCourses": 3,
    "inProgressCourses": 5
  },
  "recommendedCourses": [...]
}
```

