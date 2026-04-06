import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Roles, Public } from 'nest-keycloak-connect';
import { OrganizationService } from '../services/organization.service';

@Controller('courses')
export class CoursesController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get()
  @Public()
  async getAll() {
    return this.orgService.getAllCourses();
  }

  @Post()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async create(@Body() data: { name: string; code: string; credits: number; capacity?: number; programId: string }) {
    return this.orgService.createCourse(data);
  }


  @Get('program/:programId')
  @Public()
  async getByProgram(@Param('programId') programId: string) {
    return this.orgService.getCoursesByProgram(programId);
  }
}
