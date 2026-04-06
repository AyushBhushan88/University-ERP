import { Controller, Get, Body, Patch, UseGuards } from '@nestjs/common';
import { Roles, AuthenticatedUser } from 'nest-keycloak-connect';
import { StudentService } from '../services/student.service';

@Controller('student-profile')
export class StudentProfileController {
  constructor(private readonly studentService: StudentService) {}

  @Get('me')
  @Roles({ roles: ['realm:Student'] })
  async getMyProfile(@AuthenticatedUser() user: any) {
    return this.studentService.getStudentByByField('keycloakId', user.sub);
  }

  @Patch('me')
  @Roles({ roles: ['realm:Student'] })
  async updateMyProfile(
    @AuthenticatedUser() user: any,
    @Body() data: {
      firstName?: string;
      lastName?: string;
      phone?: string;
      address?: string;
      dateOfBirth?: string;
    },
  ) {
    const student = await this.studentService.getStudentByByField('keycloakId', user.sub);
    return this.studentService.updateProfile(student.id, {
      ...data,
      dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth) : undefined,
    });
  }
}
