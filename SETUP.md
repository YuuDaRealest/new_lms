# Setup Instructions

## Prerequisites

- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn

## Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your database credentials:
```
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=lms_db
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
PORT=3000
NODE_ENV=development
```

5. Create PostgreSQL database:
```bash
createdb lms_db
```

6. Run the application:
```bash
npm run start:dev
```

7. Seed the database (in a new terminal):
```bash
npm run seed
```

The backend will be running on `http://localhost:3000`

## Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The frontend will be running on `http://localhost:3001`

## Demo Accounts

After seeding, you can login with:

- **Developer**: `dev1` / `password123`
- **Tester**: `qe1` / `password123`
- **Project Manager**: `pm1` / `password123`

## API Endpoints

- Base URL: `http://localhost:3000/api`
- Login: `POST /auth/login`
- Dashboard: `GET /dashboard` (requires auth)
- Courses: `GET /courses`
- Learning Paths: `GET /learning-paths/me`

## Project Structure

```
NewMoodle/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── entities/     # TypeORM entities
│   │   ├── modules/      # Feature modules
│   │   ├── config/       # Configuration
│   │   └── database/     # Seeds
│   └── package.json
├── frontend/         # Next.js App
│   ├── app/          # Pages and components
│   └── package.json
└── docs/            # Documentation
```

## Next Steps

1. Implement SCORM package upload and extraction
2. Add AD/IAM authentication integration
3. Enhance UI/UX
4. Add more course content
5. Implement quiz and survey UI
6. Add progress tracking visualization

