import {
  Controller,
  Get,
  Param,
  UseGuards,
  Request,
  ParseIntPipe,
} from '@nestjs/common';
import { ProgressService } from './progress.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('progress')
@UseGuards(JwtAuthGuard)
export class ProgressController {
  constructor(private progressService: ProgressService) {}

  @Get('me')
  async getMyProgress(@Request() req) {
    return this.progressService.getMyProgress(req.user.id);
  }

  @Get('course/:courseId')
  async getCourseProgress(
    @Request() req,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.progressService.getCourseProgress(req.user.id, courseId);
  }

  @Get('history')
  async getHistory(@Request() req) {
    const history = await this.progressService.getHistory(req.user.id);
    return { data: history };
  }
}

