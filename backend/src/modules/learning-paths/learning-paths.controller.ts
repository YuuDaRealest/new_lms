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
import { LearningPathsService } from './learning-paths.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { LearningPath } from '../../entities/learning-path.entity';

@Controller('learning-paths')
@UseGuards(JwtAuthGuard)
export class LearningPathsController {
  constructor(private learningPathsService: LearningPathsService) {}

  @Get()
  async findAll() {
    const paths = await this.learningPathsService.findAll();
    return { data: paths };
  }

  @Get('role/:roleId')
  async findByRole(@Param('roleId', ParseIntPipe) roleId: number) {
    return this.learningPathsService.findByRole(roleId);
  }

  @Get('me')
  async getMyPath(@Request() req) {
    if (!req.user.roleId) {
      return null;
    }
    return this.learningPathsService.findByRole(req.user.roleId);
  }

  @Post()
  async create(@Body() pathData: Partial<LearningPath>) {
    return this.learningPathsService.create(pathData);
  }
}

