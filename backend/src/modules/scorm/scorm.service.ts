import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ScormPackage } from '../../entities/scorm-package.entity';

@Injectable()
export class ScormService {
  constructor(
    @InjectRepository(ScormPackage)
    private scormRepository: Repository<ScormPackage>,
  ) {}

  async upload(file: Express.Multer.File, courseId: number, lessonId?: number): Promise<ScormPackage> {
    // TODO: Extract SCORM manifest, unzip package
    const packageData = this.scormRepository.create({
      packageName: file.originalname,
      packagePath: file.path,
      courseId,
      lessonId,
    });
    return this.scormRepository.save(packageData);
  }

  async findOne(id: number): Promise<ScormPackage> {
    return this.scormRepository.findOne({ where: { id } });
  }
}

