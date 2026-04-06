import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { Roles, Public, Unprotected } from 'nest-keycloak-connect';
import { OrganizationService } from '../services/organization.service';

@Controller('faculties')
export class FacultiesController {
  constructor(private readonly orgService: OrganizationService) {}

  @Get()
  @Public() // Allow public access for now
  async getAll() {
    return this.orgService.getAllFaculties();
  }

  @Post()
  @Roles({ roles: ['realm:Admin'] })
  async create(@Body() data: { name: string; description?: string }) {
    return this.orgService.createFaculty(data);
  }

  @Get(':id')
  @Public()
  async getOne(@Param('id') id: string) {
    return this.orgService.getFacultyById(id);
  }
}
