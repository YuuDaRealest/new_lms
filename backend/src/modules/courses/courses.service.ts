import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '../../entities/course.entity';
import { Enrollment } from '../../entities/enrollment.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private coursesRepository: Repository<Course>,
    @InjectRepository(Enrollment)
    private enrollmentsRepository: Repository<Enrollment>,
  ) {}

  async findAll(filters?: { skillId?: number; roleId?: number }): Promise<Course[]> {
    const query = this.coursesRepository.createQueryBuilder('course')
      .leftJoinAndSelect('course.skill', 'skill')
      .leftJoinAndSelect('course.instructor', 'instructor')
      .leftJoinAndSelect('course.lessons', 'lessons')
      .leftJoinAndSelect('course.quizzes', 'quizzes');

    if (filters?.skillId) {
      query.where('course.skillId = :skillId', { skillId: filters.skillId });
    }

    return query.getMany();
  }

  async findOne(id: number): Promise<Course> {
    return this.coursesRepository.findOne({
      where: { id },
      relations: ['skill', 'instructor', 'lessons', 'quizzes', 'surveys'],
    });
  }

  async create(courseData: Partial<Course>): Promise<Course> {
    const course = this.coursesRepository.create(courseData);
    return this.coursesRepository.save(course);
  }

  async update(id: number, courseData: Partial<Course>): Promise<Course> {
    await this.coursesRepository.update(id, courseData);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.coursesRepository.delete(id);
  }

  async enroll(userId: number, courseId: number): Promise<Enrollment> {
    const enrollment = this.enrollmentsRepository.create({
      userId,
      courseId,
    });
    return this.enrollmentsRepository.save(enrollment);
  }

  async getMyCourses(userId: number): Promise<Course[]> {
    const enrollments = await this.enrollmentsRepository.find({
      where: { userId },
      relations: ['course', 'course.skill', 'course.lessons'],
    });
    return enrollments.map((e) => e.course);
  }
}

