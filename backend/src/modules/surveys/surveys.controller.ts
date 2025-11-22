import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { SurveysService } from './surveys.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Survey } from '../../entities/survey.entity';

@Controller('surveys')
@UseGuards(JwtAuthGuard)
export class SurveysController {
  constructor(private surveysService: SurveysService) {}

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.surveysService.findOne(id);
  }

  @Post()
  async create(@Body() surveyData: Partial<Survey>) {
    return this.surveysService.create(surveyData);
  }

  @Post(':id/submit')
  async submit(
    @Request() req,
    @Param('id', ParseIntPipe) surveyId: number,
    @Body() body: { courseId: number; responses: Record<string, any> },
  ) {
    await this.surveysService.submitResponse(
      req.user.id,
      surveyId,
      body.courseId,
      body.responses,
    );
    return { message: 'Survey submitted successfully' };
  }
}

