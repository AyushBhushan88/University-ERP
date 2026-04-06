import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { EnrollmentStatus } from '../../common/prisma/generated/client/client';

@Injectable()
export class StudentService {
  constructor(private prisma: PrismaService) {}

  async createStudent(data: {
    keycloakId: string;
    studentId: string;
    programId: string;
    firstName: string;
    lastName: string;
    email: string;
  }) {
    try {
      return await this.prisma.student.create({
        data: {
          keycloakId: data.keycloakId,
          studentId: data.studentId,
          programId: data.programId,
          profile: {
            create: {
              firstName: data.firstName,
              lastName: data.lastName,
              email: data.email,
            },
          },
        },
        include: { profile: true, program: true },
      });
    } catch (error) {
      throw new ConflictException('Student ID, Keycloak ID or Email already exists');
    }
  }

  async getAllStudents(filters?: { programId?: string; status?: EnrollmentStatus }) {
    return this.prisma.student.findMany({
      where: {
        programId: filters?.programId,
        status: filters?.status,
      },
      include: { profile: true, program: true },
    });
  }

  async getStudentById(id: string) {
    const student = await this.prisma.student.findUnique({
      where: { id },
      include: { profile: true, program: true },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async getStudentByByField(field: 'keycloakId' | 'studentId', value: string) {
    const student = await this.prisma.student.findUnique({
      where: field === 'keycloakId' ? { keycloakId: value } : { studentId: value },
      include: { profile: true, program: true },
    });
    if (!student) throw new NotFoundException('Student not found');
    return student;
  }

  async updateProfile(studentId: string, data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    dateOfBirth?: Date;
  }) {
    return this.prisma.studentProfile.update({
      where: { studentId },
      data,
    });
  }

  async updateStatus(id: string, status: EnrollmentStatus) {
    return this.prisma.student.update({
      where: { id },
      data: { status },
    });
  }
}
