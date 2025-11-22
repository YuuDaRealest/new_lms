import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LearningPath } from '../../entities/learning-path.entity';
import { Skill } from '../../entities/skill.entity';

@Injectable()
export class LearningPathsService {
  constructor(
    @InjectRepository(LearningPath)
    private learningPathsRepository: Repository<LearningPath>,
    @InjectRepository(Skill)
    private skillsRepository: Repository<Skill>,
  ) {}

  async findAll(): Promise<LearningPath[]> {
    return this.learningPathsRepository.find({
      relations: ['role', 'skills', 'skills.courses'],
    });
  }

  async findByRole(roleId: number): Promise<LearningPath | null> {
    return this.learningPathsRepository.findOne({
      where: { roleId },
      relations: ['role', 'skills', 'skills.courses'],
    });
  }

  async create(pathData: Partial<LearningPath>): Promise<LearningPath> {
    const path = this.learningPathsRepository.create(pathData);
    return this.learningPathsRepository.save(path);
  }
}

