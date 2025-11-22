# Database Schema

Schema rút gọn từ Moodle, tối ưu cho enterprise LMS.

## Core Tables

### 1. users
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255),
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  auth_method VARCHAR(50) DEFAULT 'manual', -- 'ad', 'iam', 'manual'
  ad_username VARCHAR(255), -- For AD integration
  iam_user_id VARCHAR(255), -- For IAM integration
  role_id INTEGER REFERENCES roles(id),
  department_id INTEGER REFERENCES departments(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. roles
```sql
CREATE TABLE roles (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL, -- 'Developer', 'Tester', 'Project Manager'
  code VARCHAR(50) UNIQUE NOT NULL, -- 'DEV', 'QE', 'PM'
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 3. departments
```sql
CREATE TABLE departments (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL, -- 'DEV', 'QE', 'PM'
  code VARCHAR(50) UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4. learning_paths
```sql
CREATE TABLE learning_paths (
  id SERIAL PRIMARY KEY,
  role_id INTEGER REFERENCES roles(id) NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 5. skills
```sql
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  learning_path_id INTEGER REFERENCES learning_paths(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 6. courses
```sql
CREATE TABLE courses (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  code VARCHAR(100) UNIQUE,
  skill_id INTEGER REFERENCES skills(id),
  instructor_id INTEGER REFERENCES users(id),
  duration_minutes INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 7. lessons
```sql
CREATE TABLE lessons (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content_type VARCHAR(50) NOT NULL, -- 'text', 'video', 'scorm'
  content TEXT, -- For text content
  video_url VARCHAR(500), -- For video content
  scorm_package_id INTEGER REFERENCES scorm_packages(id),
  order_index INTEGER DEFAULT 0,
  duration_minutes INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 8. scorm_packages
```sql
CREATE TABLE scorm_packages (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id),
  lesson_id INTEGER REFERENCES lessons(id),
  package_name VARCHAR(255) NOT NULL,
  package_path VARCHAR(500) NOT NULL, -- Path to uploaded .zip
  version VARCHAR(50),
  manifest_data JSONB, -- Parsed SCORM manifest
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 9. enrollments
```sql
CREATE TABLE enrollments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  progress_percentage INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'in_progress', -- 'in_progress', 'completed', 'dropped'
  UNIQUE(user_id, course_id)
);
```

### 10. user_progress
```sql
CREATE TABLE user_progress (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
  is_completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP,
  time_spent_minutes INTEGER DEFAULT 0,
  scorm_data JSONB, -- SCORM progress data
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, lesson_id)
);
```

### 11. quizzes
```sql
CREATE TABLE quizzes (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  passing_score INTEGER DEFAULT 70, -- Percentage
  time_limit_minutes INTEGER,
  max_attempts INTEGER DEFAULT 3,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 12. questions
```sql
CREATE TABLE questions (
  id SERIAL PRIMARY KEY,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type VARCHAR(50) NOT NULL, -- 'multiple_choice', 'true_false', 'short_answer'
  options JSONB, -- For multiple choice: [{text, is_correct}]
  correct_answer TEXT, -- For short answer or true/false
  points INTEGER DEFAULT 1,
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 13. quiz_attempts
```sql
CREATE TABLE quiz_attempts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  quiz_id INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  score INTEGER,
  percentage INTEGER,
  passed BOOLEAN DEFAULT false,
  started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP,
  answers JSONB -- {question_id: answer}
);
```

### 14. surveys
```sql
CREATE TABLE surveys (
  id SERIAL PRIMARY KEY,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 15. survey_questions
```sql
CREATE TABLE survey_questions (
  id SERIAL PRIMARY KEY,
  survey_id INTEGER REFERENCES surveys(id) ON DELETE CASCADE,
  question_text TEXT NOT NULL,
  question_type VARCHAR(50) NOT NULL, -- 'rating', 'text', 'choice'
  options JSONB, -- For choice type
  order_index INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 16. survey_responses
```sql
CREATE TABLE survey_responses (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  survey_id INTEGER REFERENCES surveys(id) ON DELETE CASCADE,
  course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
  responses JSONB NOT NULL, -- {question_id: answer}
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, survey_id, course_id)
);
```

## Indexes

```sql
CREATE INDEX idx_users_role ON users(role_id);
CREATE INDEX idx_users_department ON users(department_id);
CREATE INDEX idx_learning_paths_role ON learning_paths(role_id);
CREATE INDEX idx_courses_skill ON courses(skill_id);
CREATE INDEX idx_lessons_course ON lessons(course_id);
CREATE INDEX idx_enrollments_user ON enrollments(user_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_user_progress_user ON user_progress(user_id);
CREATE INDEX idx_user_progress_course ON user_progress(course_id);
CREATE INDEX idx_quiz_attempts_user ON quiz_attempts(user_id);
CREATE INDEX idx_survey_responses_user ON survey_responses(user_id);
```

## Relationships

```
users → roles (many-to-one)
users → departments (many-to-one)
roles → learning_paths (one-to-many)
learning_paths → skills (one-to-many)
skills → courses (one-to-many)
courses → lessons (one-to-many)
courses → quizzes (one-to-many)
courses → surveys (one-to-many)
courses → enrollments (one-to-many)
users → enrollments (one-to-many)
users → user_progress (one-to-many)
lessons → scorm_packages (one-to-one)
quizzes → questions (one-to-many)
users → quiz_attempts (one-to-many)
surveys → survey_questions (one-to-many)
users → survey_responses (one-to-many)
```

