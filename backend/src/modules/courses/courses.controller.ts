import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { CoursesService } from './courses.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Course } from '../../entities/course.entity';

@Controller('courses')
@UseGuards(JwtAuthGuard)
export class CoursesController {
  constructor(private coursesService: CoursesService) {}

  @Get()
  async findAll(
    @Query('skillId') skillId?: string,
    @Query('roleId') roleId?: string,
  ) {
    const filters: any = {};
    if (skillId) filters.skillId = parseInt(skillId);
    if (roleId) filters.roleId = parseInt(roleId);
    const courses = await this.coursesService.findAll(filters);
    return { data: courses };
  }

  @Get('me')
  async getMyCourses(@Request() req) {
    const courses = await this.coursesService.getMyCourses(req.user.id);
    return { data: courses };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.coursesService.findOne(id);
  }

  @Post()
  async create(@Body() courseData: Partial<Course>) {
    return this.coursesService.create(courseData);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() courseData: Partial<Course>,
  ) {
    return this.coursesService.update(id, courseData);
  }

  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    await this.coursesService.delete(id);
    return { message: 'Course deleted successfully' };
  }

  @Post(':id/enroll')
  async enroll(@Request() req, @Param('id', ParseIntPipe) courseId: number) {
    const enrollment = await this.coursesService.enroll(req.user.id, courseId);
    return { enrollment, message: 'Enrolled successfully' };
  }
}

