import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Survey } from '../../entities/survey.entity';
import { SurveyQuestion } from '../../entities/survey-question.entity';
import { SurveyResponse } from '../../entities/survey-response.entity';

@Injectable()
export class SurveysService {
  constructor(
    @InjectRepository(Survey)
    private surveysRepository: Repository<Survey>,
    @InjectRepository(SurveyQuestion)
    private questionsRepository: Repository<SurveyQuestion>,
    @InjectRepository(SurveyResponse)
    private responsesRepository: Repository<SurveyResponse>,
  ) {}

  async findOne(id: number): Promise<Survey> {
    return this.surveysRepository.findOne({
      where: { id },
      relations: ['questions'],
    });
  }

  async create(surveyData: Partial<Survey>): Promise<Survey> {
    const survey = this.surveysRepository.create(surveyData);
    return this.surveysRepository.save(survey);
  }

  async submitResponse(
    userId: number,
    surveyId: number,
    courseId: number,
    responses: Record<string, any>,
  ): Promise<SurveyResponse> {
    const response = this.responsesRepository.create({
      userId,
      surveyId,
      courseId,
      responses,
    });
    return this.responsesRepository.save(response);
  }
}

