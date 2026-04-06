import { Controller, Get, Post, Body, Param, Query, Patch } from '@nestjs/common';
import { Public, Roles } from 'nest-keycloak-connect';
import { AdmissionsService } from '../services/admissions.service';
import { ApplicationStatus } from '../../common/prisma/generated/client/client';

@Controller('admissions')
export class AdmissionsController {
  constructor(private readonly admissionsService: AdmissionsService) {}

  @Post('apply')
  @Public()
  async apply(@Body() data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    programId: string;
    documents?: string[];
  }) {
    return this.admissionsService.submitApplication(data);
  }

  @Get()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getAll(
    @Query('status') status?: ApplicationStatus,
    @Query('programId') programId?: string,
  ) {
    return this.admissionsService.getAllApplications({ status, programId });
  }

  @Get(':id')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getOne(@Param('id') id: string) {
    return this.admissionsService.getApplicationById(id);
  }

  @Patch(':id/status')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async updateStatus(
    @Param('id') id: string,
    @Body() data: { status: ApplicationStatus; reviewNotes?: string },
  ) {
    return this.admissionsService.updateStatus(id, data);
  }
}
