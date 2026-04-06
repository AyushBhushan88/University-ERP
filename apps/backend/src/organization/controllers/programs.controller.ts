import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { Roles, Public } from 'nest-keycloak-connect';
import { OrganizationService } from '../services/organization.service';

@Controller('programs')
export class ProgramsController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get()
  @Public()
  async getAll() {
    return this.orgService.getAllPrograms();
  }

  @Post()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async create(@Body() data: { name: string; description?: string; departmentId: string }) {
    return this.orgService.createProgram(data);
  }

  @Get('department/:departmentId')
  @Public()
  async getByDepartment(@Param('departmentId') departmentId: string) {
    return this.orgService.getProgramsByDepartment(departmentId);
  }
}
