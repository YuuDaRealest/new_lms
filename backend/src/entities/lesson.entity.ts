import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Course } from './course.entity';
import { ScormPackage } from './scorm-package.entity';

@Entity('lessons')
export class Lesson {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'course_id' })
  courseId: number;

  @ManyToOne(() => Course, (course) => course.lessons, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'course_id' })
  course: Course;

  @Column()
  title: string;

  @Column({
    name: 'content_type',
    type: 'varchar',
    length: 50,
  })
  contentType: 'text' | 'video' | 'scorm';

  @Column({ type: 'text', nullable: true })
  content: string;

  @Column({ name: 'video_url', nullable: true })
  videoUrl: string;

  @Column({ name: 'scorm_package_id', nullable: true })
  scormPackageId: number;

  @OneToOne(() => ScormPackage, { nullable: true })
  @JoinColumn({ name: 'scorm_package_id' })
  scormPackage: ScormPackage;

  @Column({ name: 'order_index', default: 0 })
  orderIndex: number;

  @Column({ name: 'duration_minutes', nullable: true })
  durationMinutes: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

