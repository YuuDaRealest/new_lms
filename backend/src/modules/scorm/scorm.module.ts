import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScormController } from './scorm.controller';
import { ScormService } from './scorm.service';
import { ScormPackage } from '../../entities/scorm-package.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ScormPackage])],
  controllers: [ScormController],
  providers: [ScormService],
  exports: [ScormService],
})
export class ScormModule {}

