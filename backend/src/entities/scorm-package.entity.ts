import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
} from 'typeorm';
import { Course } from './course.entity';
import { Lesson } from './lesson.entity';

@Entity('scorm_packages')
export class ScormPackage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'course_id', nullable: true })
  courseId: number;

  @ManyToOne(() => Course)
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column({ name: 'lesson_id', nullable: true })
  lessonId: number;

  @ManyToOne(() => Lesson)
  @JoinColumn({ name: 'lesson_id' })
  lesson: Lesson;

  @Column({ name: 'package_name' })
  packageName: string;

  @Column({ name: 'package_path' })
  packagePath: string;

  @Column({ nullable: true })
  version: string;

  @Column({ name: 'manifest_data', type: 'jsonb', nullable: true })
  manifestData: any;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}

