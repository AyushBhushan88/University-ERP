import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { StaffStatus, StaffDesignation } from '../../common/prisma/generated/client/client';

@Injectable()
export class StaffService {
  constructor(private prisma: PrismaService) {}

  async createStaff(data: {
    keycloakId: string;
    staffId: string;
    departmentId: string;
    designation: StaffDesignation;
    firstName: string;
    lastName: string;
    email: string;
  }) {
    try {
      return await this.prisma.staff.create({
        data: {
          keycloakId: data.keycloakId,
          staffId: data.staffId,
          departmentId: data.departmentId,
          designation: data.designation,
          profile: {
            create: {
              firstName: data.firstName,
              lastName: data.lastName,
              email: data.email,
            },
          },
        },
        include: { profile: true, department: true },
      });
    } catch (error) {
      throw new ConflictException('Staff ID, Keycloak ID or Email already exists');
    }
  }

  async getAllStaff(filters?: { departmentId?: string; status?: StaffStatus; designation?: StaffDesignation }) {
    return this.prisma.staff.findMany({
      where: {
        departmentId: filters?.departmentId,
        status: filters?.status,
        designation: filters?.designation,
      },
      include: { profile: true, department: true, courses: true },
    });
  }

  async getStaffById(id: string) {
    const staff = await this.prisma.staff.findUnique({
      where: { id },
      include: { profile: true, department: true, courses: true },
    });
    if (!staff) throw new NotFoundException('Staff not found');
    return staff;
  }

  async getStaffByField(field: 'keycloakId' | 'staffId', value: string) {
    const staff = await this.prisma.staff.findUnique({
      where: field === 'keycloakId' ? { keycloakId: value } : { staffId: value },
      include: { profile: true, department: true, courses: true },
    });
    if (!staff) throw new NotFoundException('Staff not found');
    return staff;
  }

  async updateProfile(staffId: string, data: {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    bio?: string;
  }) {
    return this.prisma.staffProfile.update({
      where: { staffId },
      data,
    });
  }

  async updateStatus(id: string, status: StaffStatus) {
    return this.prisma.staff.update({
      where: { id },
      data: { status },
    });
  }

  async assignCourse(staffId: string, courseId: string) {
    return this.prisma.course.update({
      where: { id: courseId },
      data: { lecturerId: staffId },
    });
  }

  async removeCourse(courseId: string) {
    return this.prisma.course.update({
      where: { id: courseId },
      data: { lecturerId: null },
    });
  }
}
