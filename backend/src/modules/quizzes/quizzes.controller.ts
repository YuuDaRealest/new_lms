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
import { QuizzesService } from './quizzes.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Quiz } from '../../entities/quiz.entity';

@Controller('quizzes')
@UseGuards(JwtAuthGuard)
export class QuizzesController {
  constructor(private quizzesService: QuizzesService) {}

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.quizzesService.findOne(id);
  }

  @Post()
  async create(@Body() quizData: Partial<Quiz>) {
    return this.quizzesService.create(quizData);
  }

  @Post(':id/submit')
  async submit(
    @Request() req,
    @Param('id', ParseIntPipe) quizId: number,
    @Body() body: { answers: Record<string, any> },
  ) {
    const attempt = await this.quizzesService.submitAttempt(
      req.user.id,
      quizId,
      body.answers,
    );
    return { attempt };
  }
}

