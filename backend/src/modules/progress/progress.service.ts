import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserProgress } from '../../entities/user-progress.entity';
import { Enrollment } from '../../entities/enrollment.entity';

@Injectable()
export class ProgressService {
  constructor(
    @InjectRepository(UserProgress)
    private progressRepository: Repository<UserProgress>,
    @InjectRepository(Enrollment)
    private enrollmentsRepository: Repository<Enrollment>,
  ) {}

  async getMyProgress(userId: number) {
    const enrollments = await this.enrollmentsRepository.find({
      where: { userId },
      relations: ['course'],
    });

    const totalCourses = enrollments.length;
    const completedCourses = enrollments.filter(
      (e) => e.status === 'completed',
    ).length;
    const inProgressCourses = enrollments.filter(
      (e) => e.status === 'in_progress',
    ).length;

    return {
      totalCourses,
      completedCourses,
      inProgressCourses,
    };
  }

  async getCourseProgress(userId: number, courseId: number) {
    const progress = await this.progressRepository.find({
      where: { userId, courseId },
      relations: ['lesson'],
    });

    const totalLessons = progress.length;
    const completedLessons = progress.filter((p) => p.isCompleted).length;
    const progressPercentage = totalLessons > 0
      ? Math.round((completedLessons / totalLessons) * 100)
      : 0;

    return {
      courseId,
      progressPercentage,
      completedLessons,
      totalLessons,
      lessons: progress.map((p) => ({
        lessonId: p.lessonId,
        isCompleted: p.isCompleted,
        completedAt: p.completedAt,
        timeSpentMinutes: p.timeSpentMinutes,
      })),
    };
  }

  async getHistory(userId: number) {
    return this.progressRepository.find({
      where: { userId, isCompleted: true },
      relations: ['course', 'lesson'],
      order: { completedAt: 'DESC' },
      take: 20,
    });
  }
}

