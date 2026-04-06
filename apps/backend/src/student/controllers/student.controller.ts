import { Controller, Get, Post, Body, Param, Query, Patch } from '@nestjs/common';
import { Roles, Public } from 'nest-keycloak-connect';
import { StudentService } from '../services/student.service';
import { EnrollmentStatus } from '../../common/prisma/generated/client/client';

@Controller('students')
export class StudentController {
  constructor(private readonly studentService: StudentService) {}

  @Get()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getAll(
    @Query('programId') programId?: string,
    @Query('status') status?: EnrollmentStatus,
  ) {
    return this.studentService.getAllStudents({ programId, status });
  }

  @Post()
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async create(@Body() data: {
    keycloakId: string;
    studentId: string;
    programId: string;
    firstName: string;
    lastName: string;
    email: string;
  }) {
    return this.studentService.createStudent(data);
  }

  @Get(':id')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async getOne(@Param('id') id: string) {
    return this.studentService.getStudentById(id);
  }

  @Patch(':id/status')
  @Roles({ roles: ['realm:Admin', 'realm:Registrar'] })
  async updateStatus(@Param('id') id: string, @Body('status') status: EnrollmentStatus) {
    return this.studentService.updateStatus(id, status);
  }
}
