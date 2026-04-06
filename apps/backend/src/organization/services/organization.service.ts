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

  // Programs
  async createProgram(data: { name: string; description?: string; departmentId: string }) {
    try {
      return await this.prisma.program.create({ data });
    } catch (error) {
      throw new ConflictException('Program already exists or Department not found');
    }
  }

  async getAllPrograms() {
    return this.prisma.program.findMany({
      include: { department: true, courses: true },
    });
  }

  async getProgramsByDepartment(departmentId: string) {
    return this.prisma.program.findMany({
      where: { departmentId },
      include: { courses: true },
    });
  }

  // Courses
  async createCourse(data: { name: string; code: string; credits: number; capacity?: number; programId: string }) {
    if (data.credits <= 0) throw new ConflictException('Credits must be positive');
    try {
      return await this.prisma.course.create({ data });
    } catch (error) {
      throw new ConflictException('Course code already exists or Program not found');
    }
  }

  async getAllCourses() {
    return this.prisma.course.findMany({
      include: { 
        program: true, 
        lecturer: { include: { profile: true } },
        _count: {
          select: { enrollments: { where: { status: 'ENROLLED' } } }
        }
      },
    });
  }

  async getCoursesByProgram(programId: string) {
    return this.prisma.course.findMany({
      where: { programId },
    });
  }
}
