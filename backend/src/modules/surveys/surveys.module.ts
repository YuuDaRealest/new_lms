import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SurveysController } from './surveys.controller';
import { SurveysService } from './surveys.service';
import { Survey } from '../../entities/survey.entity';
import { SurveyQuestion } from '../../entities/survey-question.entity';
import { SurveyResponse } from '../../entities/survey-response.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Survey, SurveyQuestion, SurveyResponse])],
  controllers: [SurveysController],
  providers: [SurveysService],
  exports: [SurveysService],
})
export class SurveysModule {}

