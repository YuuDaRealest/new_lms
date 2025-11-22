import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningPathsController } from './learning-paths.controller';
import { LearningPathsService } from './learning-paths.service';
import { LearningPath } from '../../entities/learning-path.entity';
import { Skill } from '../../entities/skill.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LearningPath, Skill])],
  controllers: [LearningPathsController],
  providers: [LearningPathsService],
  exports: [LearningPathsService],
})
export class LearningPathsModule {}

