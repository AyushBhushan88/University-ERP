import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { Roles, AuthenticatedUser } from 'nest-keycloak-connect';
import { EnrollmentService } from '../services/enrollment.service';

@Controller('enrollment')
export class EnrollmentController {
  constructor(private readonly enrollmentService: EnrollmentService) {}

  @Post(':courseId/enroll')
  @Roles({ roles: ['realm:Student'] })
  async enroll(
    @AuthenticatedUser() user: any,
    @Param('courseId') courseId: string,
  ) {
    return this.enrollmentService.enrollStudent(user.sub, courseId);
  }

  @Delete(':enrollmentId/drop')
  @Roles({ roles: ['realm:Student'] })
  async drop(
    @AuthenticatedUser() user: any,
    @Param('enrollmentId') enrollmentId: string,
  ) {
    return this.enrollmentService.dropCourse(user.sub, enrollmentId);
  }

  @Get('my-schedule')
  @Roles({ roles: ['realm:Student'] })
  async getMySchedule(@AuthenticatedUser() user: any) {
    return this.enrollmentService.getStudentSchedule(user.sub);
  }
}
