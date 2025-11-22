import { DataSource } from 'typeorm';
import { Role } from '../../entities/role.entity';
import { Department } from '../../entities/department.entity';
import { User } from '../../entities/user.entity';
import { LearningPath } from '../../entities/learning-path.entity';
import { Skill } from '../../entities/skill.entity';
import { Course } from '../../entities/course.entity';
import { Lesson } from '../../entities/lesson.entity';
import { Quiz } from '../../entities/quiz.entity';
import { Question } from '../../entities/question.entity';
import { Survey } from '../../entities/survey.entity';
import { SurveyQuestion } from '../../entities/survey-question.entity';
import * as bcrypt from 'bcrypt';

export async function seedData(dataSource: DataSource) {
  // Clear existing data - use query builder to delete all
  const queryRunner = dataSource.createQueryRunner();
  await queryRunner.connect();
  
  try {
    await queryRunner.query('TRUNCATE TABLE survey_questions CASCADE');
    await queryRunner.query('TRUNCATE TABLE surveys CASCADE');
    await queryRunner.query('TRUNCATE TABLE questions CASCADE');
    await queryRunner.query('TRUNCATE TABLE quizzes CASCADE');
    await queryRunner.query('TRUNCATE TABLE lessons CASCADE');
    await queryRunner.query('TRUNCATE TABLE courses CASCADE');
    await queryRunner.query('TRUNCATE TABLE skills CASCADE');
    await queryRunner.query('TRUNCATE TABLE learning_paths CASCADE');
    await queryRunner.query('TRUNCATE TABLE users CASCADE');
    await queryRunner.query('TRUNCATE TABLE roles CASCADE');
    await queryRunner.query('TRUNCATE TABLE departments CASCADE');
  } catch (error) {
    // If tables don't exist yet, that's okay - they'll be created
    console.log('Note: Some tables may not exist yet:', error.message);
  }
  
  await queryRunner.release();

  // Create Departments
  const devDept = dataSource.getRepository(Department).create({
    name: 'Development',
    code: 'DEV',
    description: 'Software Development Department',
  });
  const qeDept = dataSource.getRepository(Department).create({
    name: 'Quality Engineering',
    code: 'QE',
    description: 'Quality Engineering Department',
  });
  const pmDept = dataSource.getRepository(Department).create({
    name: 'Project Management',
    code: 'PM',
    description: 'Project Management Department',
  });
  await dataSource.getRepository(Department).save([devDept, qeDept, pmDept]);

  // Create Roles
  const devRole = dataSource.getRepository(Role).create({
    name: 'Developer',
    code: 'DEV',
    description: 'Software Developer',
  });
  const qeRole = dataSource.getRepository(Role).create({
    name: 'Tester',
    code: 'QE',
    description: 'Quality Engineer / Tester',
  });
  const pmRole = dataSource.getRepository(Role).create({
    name: 'Project Manager',
    code: 'PM',
    description: 'Project Manager',
  });
  await dataSource.getRepository(Role).save([devRole, qeRole, pmRole]);

  // Create Users
  const passwordHash = await bcrypt.hash('password123', 10);
  const devUser = dataSource.getRepository(User).create({
    username: 'dev1',
    email: 'dev1@company.com',
    passwordHash,
    firstName: 'John',
    lastName: 'Developer',
    authMethod: 'manual',
    roleId: devRole.id,
    departmentId: devDept.id,
  });
  const qeUser = dataSource.getRepository(User).create({
    username: 'qe1',
    email: 'qe1@company.com',
    passwordHash,
    firstName: 'Jane',
    lastName: 'Tester',
    authMethod: 'manual',
    roleId: qeRole.id,
    departmentId: qeDept.id,
  });
  const pmUser = dataSource.getRepository(User).create({
    username: 'pm1',
    email: 'pm1@company.com',
    passwordHash,
    firstName: 'Bob',
    lastName: 'Manager',
    authMethod: 'manual',
    roleId: pmRole.id,
    departmentId: pmDept.id,
  });
  await dataSource.getRepository(User).save([devUser, qeUser, pmUser]);

  // Create Learning Paths
  const devPath = dataSource.getRepository(LearningPath).create({
    roleId: devRole.id,
    name: 'Developer Learning Path',
    description: 'Complete learning path for software developers',
  });
  const qePath = dataSource.getRepository(LearningPath).create({
    roleId: qeRole.id,
    name: 'QA Engineer Learning Path',
    description: 'Complete learning path for QA engineers',
  });
  const pmPath = dataSource.getRepository(LearningPath).create({
    roleId: pmRole.id,
    name: 'Project Manager Learning Path',
    description: 'Complete learning path for project managers',
  });
  await dataSource.getRepository(LearningPath).save([devPath, qePath, pmPath]);

  // Create Skills for Developer
  const devSkill1 = dataSource.getRepository(Skill).create({
    learningPathId: devPath.id,
    name: 'Backend Development',
    description: 'Server-side development skills',
    orderIndex: 1,
  });
  const devSkill2 = dataSource.getRepository(Skill).create({
    learningPathId: devPath.id,
    name: 'Frontend Development',
    description: 'Client-side development skills',
    orderIndex: 2,
  });
  await dataSource.getRepository(Skill).save([devSkill1, devSkill2]);

  // Create Skills for QE
  const qeSkill1 = dataSource.getRepository(Skill).create({
    learningPathId: qePath.id,
    name: 'Manual Testing',
    description: 'Manual testing techniques',
    orderIndex: 1,
  });
  const qeSkill2 = dataSource.getRepository(Skill).create({
    learningPathId: qePath.id,
    name: 'Automation Testing',
    description: 'Test automation skills',
    orderIndex: 2,
  });
  await dataSource.getRepository(Skill).save([qeSkill1, qeSkill2]);

  // Create Skills for PM
  const pmSkill1 = dataSource.getRepository(Skill).create({
    learningPathId: pmPath.id,
    name: 'Agile Methodology',
    description: 'Agile project management',
    orderIndex: 1,
  });
  const pmSkill2 = dataSource.getRepository(Skill).create({
    learningPathId: pmPath.id,
    name: 'Team Leadership',
    description: 'Leading development teams',
    orderIndex: 2,
  });
  await dataSource.getRepository(Skill).save([pmSkill1, pmSkill2]);

  // Create Courses for Developer
  const devCourse1 = dataSource.getRepository(Course).create({
    title: 'Node.js Fundamentals',
    description: 'Learn Node.js from scratch',
    code: 'DEV-001',
    skillId: devSkill1.id,
    instructorId: devUser.id,
    durationMinutes: 120,
  });
  const devCourse2 = dataSource.getRepository(Course).create({
    title: 'React Basics',
    description: 'Introduction to React',
    code: 'DEV-002',
    skillId: devSkill2.id,
    instructorId: devUser.id,
    durationMinutes: 90,
  });
  await dataSource.getRepository(Course).save([devCourse1, devCourse2]);

  // Create Courses for QE
  const qeCourse1 = dataSource.getRepository(Course).create({
    title: 'Test Case Design',
    description: 'How to write effective test cases',
    code: 'QE-001',
    skillId: qeSkill1.id,
    instructorId: qeUser.id,
    durationMinutes: 60,
  });
  const qeCourse2 = dataSource.getRepository(Course).create({
    title: 'Selenium WebDriver',
    description: 'Automated testing with Selenium',
    code: 'QE-002',
    skillId: qeSkill2.id,
    instructorId: qeUser.id,
    durationMinutes: 150,
  });
  await dataSource.getRepository(Course).save([qeCourse1, qeCourse2]);

  // Create Courses for PM
  const pmCourse1 = dataSource.getRepository(Course).create({
    title: 'Scrum Master Certification',
    description: 'Become a certified Scrum Master',
    code: 'PM-001',
    skillId: pmSkill1.id,
    instructorId: pmUser.id,
    durationMinutes: 180,
  });
  const pmCourse2 = dataSource.getRepository(Course).create({
    title: 'Effective Team Communication',
    description: 'Improve team communication skills',
    code: 'PM-002',
    skillId: pmSkill2.id,
    instructorId: pmUser.id,
    durationMinutes: 90,
  });
  await dataSource.getRepository(Course).save([pmCourse1, pmCourse2]);

  // Create Lessons for devCourse1
  const devLesson1 = dataSource.getRepository(Lesson).create({
    courseId: devCourse1.id,
    title: 'Introduction to Node.js',
    contentType: 'text',
    content: 'Node.js is a JavaScript runtime...',
    orderIndex: 1,
    durationMinutes: 30,
  });
  const devLesson2 = dataSource.getRepository(Lesson).create({
    courseId: devCourse1.id,
    title: 'Working with Express',
    contentType: 'text',
    content: 'Express is a web framework...',
    orderIndex: 2,
    durationMinutes: 45,
  });
  await dataSource.getRepository(Lesson).save([devLesson1, devLesson2]);

  // Create Quiz for devCourse1
  const devQuiz1 = dataSource.getRepository(Quiz).create({
    courseId: devCourse1.id,
    title: 'Node.js Fundamentals Quiz',
    description: 'Test your knowledge',
    passingScore: 70,
    timeLimitMinutes: 15,
    maxAttempts: 3,
  });
  await dataSource.getRepository(Quiz).save([devQuiz1]);

  // Create Questions for devQuiz1
  const question1 = dataSource.getRepository(Question).create({
    quizId: devQuiz1.id,
    questionText: 'What is Node.js?',
    questionType: 'multiple_choice',
    options: [
      { text: 'A JavaScript framework', isCorrect: false },
      { text: 'A JavaScript runtime', isCorrect: true },
      { text: 'A database', isCorrect: false },
    ],
    points: 1,
    orderIndex: 1,
  });
  const question2 = dataSource.getRepository(Question).create({
    quizId: devQuiz1.id,
    questionText: 'Node.js uses event-driven architecture',
    questionType: 'true_false',
    correctAnswer: 'True',
    points: 1,
    orderIndex: 2,
  });
  await dataSource.getRepository(Question).save([question1, question2]);

  // Create Survey for devCourse1
  const devSurvey1 = dataSource.getRepository(Survey).create({
    courseId: devCourse1.id,
    title: 'Course Feedback',
    description: 'Please provide your feedback',
  });
  await dataSource.getRepository(Survey).save([devSurvey1]);

  // Create Survey Questions
  const surveyQ1 = dataSource.getRepository(SurveyQuestion).create({
    surveyId: devSurvey1.id,
    questionText: 'How would you rate this course?',
    questionType: 'rating',
    orderIndex: 1,
  });
  const surveyQ2 = dataSource.getRepository(SurveyQuestion).create({
    surveyId: devSurvey1.id,
    questionText: 'What did you like most?',
    questionType: 'text',
    orderIndex: 2,
  });
  const surveyQ3 = dataSource.getRepository(SurveyQuestion).create({
    surveyId: devSurvey1.id,
    questionText: 'Would you recommend this course?',
    questionType: 'choice',
    options: ['Yes', 'No', 'Maybe'],
    orderIndex: 3,
  });
  await dataSource.getRepository(SurveyQuestion).save([surveyQ1, surveyQ2, surveyQ3]);

  console.log('✅ Seed data created:');
  console.log('  - 3 Departments (DEV, QE, PM)');
  console.log('  - 3 Roles (Developer, Tester, PM)');
  console.log('  - 3 Users (dev1, qe1, pm1) - password: password123');
  console.log('  - 3 Learning Paths');
  console.log('  - 6 Skills');
  console.log('  - 6 Courses');
  console.log('  - 2 Lessons');
  console.log('  - 1 Quiz with 2 questions');
  console.log('  - 1 Survey with 3 questions');
}

