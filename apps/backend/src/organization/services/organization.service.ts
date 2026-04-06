import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';

@Injectable()
export class OrganizationService {
  constructor(private prisma: PrismaService) {}

  // Faculties
  async createFaculty(data: { name: string; description?: string }) {
    try {
      return await this.prisma.faculty.create({ data });
    } catch (error) {
      throw new ConflictException('Faculty already exists');
    }
  }

  async getAllFaculties() {
    return this.prisma.faculty.findMany({
      include: { departments: true },
    });
  }

  async getFacultyById(id: string) {
    const faculty = await this.prisma.faculty.findUnique({
      where: { id },
      include: { departments: true },
    });
    if (!faculty) throw new NotFoundException('Faculty not found');
    return faculty;
  }

  // Departments
  async createDepartment(data: { name: string; facultyId: string }) {
    try {
      return await this.prisma.department.create({ data });
    } catch (error) {
      throw new ConflictException('Department already exists or Faculty not found');
    }
  }

  async getAllDepartments() {
    return this.prisma.department.findMany({
      include: { faculty: true },
    });
  }

  async getDepartmentsByFaculty(facultyId: string) {
    return this.prisma.department.findMany({
      where: { facultyId },
    });
  }
}
