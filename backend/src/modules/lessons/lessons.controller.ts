import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { LessonsService } from './lessons.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Lesson } from '../../entities/lesson.entity';

@Controller('lessons')
@UseGuards(JwtAuthGuard)
export class LessonsController {
  constructor(private lessonsService: LessonsService) {}

  @Get('course/:courseId')
  async findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.lessonsService.findByCourse(courseId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.lessonsService.findOne(id);
  }

  @Post()
  async create(@Body() lessonData: Partial<Lesson>) {
    return this.lessonsService.create(lessonData);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() lessonData: Partial<Lesson>,
  ) {
    return this.lessonsService.update(id, lessonData);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.lessonsService.delete(id);
    return { message: 'Lesson deleted successfully' };
  }

  @Post(':id/complete')
  async complete(
    @Request() req,
    @Param('id', ParseIntPipe) lessonId: number,
    @Body() body: { courseId: number; timeSpentMinutes?: number; scormData?: any },
  ) {
    return this.lessonsService.completeLesson(
      req.user.id,
      lessonId,
      body.courseId,
      body,
    );
  }
}

