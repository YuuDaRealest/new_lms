// API Configuration
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/auth/login`,
  
  // Courses
  COURSES: `${API_BASE_URL}/courses`,
  COURSE_DETAIL: (id: number) => `${API_BASE_URL}/courses/${id}`,
  
  // Lessons
  LESSONS: `${API_BASE_URL}/lessons`,
  LESSON_DETAIL: (id: number) => `${API_BASE_URL}/lessons/${id}`,
  LESSONS_BY_COURSE: (courseId: number) => `${API_BASE_URL}/lessons/course/${courseId}`,
  
  // SCORM
  SCORM_UPLOAD: `${API_BASE_URL}/scorm/upload`,
  SCORM_LAUNCH: (id: number) => `${API_BASE_URL}/scorm/${id}/launch`,
  
  // Quizzes
  QUIZ_DETAIL: (id: number) => `${API_BASE_URL}/quizzes/${id}`,
  QUIZ_SUBMIT: (id: number) => `${API_BASE_URL}/quizzes/${id}/submit`,
};

