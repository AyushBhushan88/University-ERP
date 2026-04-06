import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Roles, Public } from 'nest-keycloak-connect';
import { OrganizationService } from '../services/organization.service';

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get()
  @Public()
  async getAll() {
    return this.orgService.getAllDepartments();
  }

  @Post()
  @Roles({ roles: ['realm:Admin'] })
  async create(@Body() data: { name: string; facultyId: string }) {
    return this.orgService.createDepartment(data);
  }

  @Get('faculty/:facultyId')
  @Public()
  async getByFaculty(@Param('facultyId') facultyId: string) {
    return this.orgService.getDepartmentsByFaculty(facultyId);
  }
}
