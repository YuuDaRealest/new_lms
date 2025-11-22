import {
  Controller,
  Post,
  Get,
  Param,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ScormService } from './scorm.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('scorm')
@UseGuards(JwtAuthGuard)
export class ScormController {
  constructor(private scormService: ScormService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('courseId', ParseIntPipe) courseId: number,
    @Body('lessonId') lessonId?: number,
  ) {
    const packageData = await this.scormService.upload(file, courseId, lessonId);
    return { package: packageData };
  }

  @Get(':id/launch')
  async launch(@Param('id', ParseIntPipe) id: number) {
    // TODO: Generate SCORM launch URL
    return { launchUrl: `/scorm/player?id=${id}` };
  }
}

