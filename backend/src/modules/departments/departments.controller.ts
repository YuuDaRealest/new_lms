import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { DepartmentsService } from './departments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Department } from '../../entities/department.entity';

@Controller('departments')
@UseGuards(JwtAuthGuard)
export class DepartmentsController {
  constructor(private departmentsService: DepartmentsService) {}

  @Get()
  async findAll() {
    const departments = await this.departmentsService.findAll();
    return { data: departments };
  }

  @Post()
  async create(@Body() departmentData: Partial<Department>) {
    return this.departmentsService.create(departmentData);
  }
}

