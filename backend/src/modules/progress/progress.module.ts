import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProgressController } from './progress.controller';
import { ProgressService } from './progress.service';
import { UserProgress } from '../../entities/user-progress.entity';
import { Enrollment } from '../../entities/enrollment.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserProgress, Enrollment])],
  controllers: [ProgressController],
  providers: [ProgressService],
  exports: [ProgressService],
})
export class ProgressModule {}

