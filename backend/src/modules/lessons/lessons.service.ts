import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lesson } from '../../entities/lesson.entity';
import { UserProgress } from '../../entities/user-progress.entity';

@Injectable()
export class LessonsService {
  constructor(
    @InjectRepository(Lesson)
    private lessonsRepository: Repository<Lesson>,
    @InjectRepository(UserProgress)
    private progressRepository: Repository<UserProgress>,
  ) {}

  async findByCourse(courseId: number): Promise<Lesson[]> {
    return this.lessonsRepository.find({
      where: { courseId },
      relations: ['scormPackage'],
      order: { orderIndex: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Lesson> {
    return this.lessonsRepository.findOne({
      where: { id },
      relations: ['course', 'scormPackage'],
    });
  }

  async create(lessonData: Partial<Lesson>): Promise<Lesson> {
    const lesson = this.lessonsRepository.create(lessonData);
    return this.lessonsRepository.save(lesson);
  }

  async update(id: number, lessonData: Partial<Lesson>): Promise<Lesson> {
    await this.lessonsRepository.update(id, lessonData);
    return this.findOne(id);
  }

  async delete(id: number): Promise<void> {
    await this.lessonsRepository.delete(id);
  }

  async completeLesson(
    userId: number,
    lessonId: number,
    courseId: number,
    data: { timeSpentMinutes?: number; scormData?: any },
  ): Promise<UserProgress> {
    let progress = await this.progressRepository.findOne({
      where: { userId, lessonId },
    });

    if (!progress) {
      progress = this.progressRepository.create({
        userId,
        lessonId,
        courseId,
      });
    }

    progress.isCompleted = true;
    progress.completedAt = new Date();
    if (data.timeSpentMinutes) {
      progress.timeSpentMinutes = data.timeSpentMinutes;
    }
    if (data.scormData) {
      progress.scormData = data.scormData;
    }

    return this.progressRepository.save(progress);
  }
}

