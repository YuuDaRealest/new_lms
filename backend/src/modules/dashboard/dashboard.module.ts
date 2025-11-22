import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { UsersModule } from '../users/users.module';
import { LearningPathsModule } from '../learning-paths/learning-paths.module';
import { CoursesModule } from '../courses/courses.module';
import { ProgressModule } from '../progress/progress.module';

@Module({
  imports: [UsersModule, LearningPathsModule, CoursesModule, ProgressModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}

