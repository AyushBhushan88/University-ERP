import { Controller, Get, Post, Body, Param, Query, Patch, Delete } from '@nestjs/common';
import { Roles } from 'nest-keycloak-connect';
import { StaffService } from '../services/staff.service';
import { StaffStatus, StaffDesignation } from '../../common/prisma/generated/client/client';

@Controller('staff')
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @Get()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getAll(
    @Query('departmentId') departmentId?: string,
    @Query('status') status?: StaffStatus,
    @Query('designation') designation?: StaffDesignation,
  ) {
    return this.staffService.getAllStaff({ departmentId, status, designation });
  }

  @Post()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async create(@Body() data: {
    keycloakId: string;
    staffId: string;
    departmentId: string;
    designation: StaffDesignation;
    firstName: string;
    lastName: string;
    email: string;
  }) {
    return this.staffService.createStaff(data);
  }

  @Get(':id')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getOne(@Param('id') id: string) {
    return this.staffService.getStaffById(id);
  }

  @Patch(':id/status')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async updateStatus(@Param('id') id: string, @Body('status') status: StaffStatus) {
    return this.staffService.updateStatus(id, status);
  }

  @Post(':id/assign-course')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async assignCourse(@Param('id') id: string, @Body('courseId') courseId: string) {
    return this.staffService.assignCourse(id, courseId);
  }

  @Delete('courses/:courseId')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async removeCourse(@Param('courseId') courseId: string) {
    return this.staffService.removeCourse(courseId);
  }
}
