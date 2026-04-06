import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CourseEnrollmentStatus } from '../../common/prisma/generated/client/client';

@Injectable()
export class EnrollmentService {
  constructor(private prisma: PrismaService) {}

  async enrollStudent(keycloakId: string, courseId: string) {
    // Get student by Keycloak ID
    const student = await this.prisma.student.findUnique({
      where: { keycloakId },
    });
    if (!student) throw new NotFoundException('Student record not found');

    return this.prisma.$transaction(async (tx) => {
      // 1. Lock the Course row to prevent concurrent capacity checks
      const courses: any[] = await tx.$queryRaw`
        SELECT id, capacity FROM "Course" 
        WHERE id = ${courseId} 
        FOR UPDATE
      `;
      
      if (courses.length === 0) {
        throw new NotFoundException('Course not found');
      }
      const course = courses[0];

      // 2. Check if student is already enrolled
      const existing = await tx.enrollment.findUnique({
        where: {
          studentId_courseId: {
            studentId: student.id,
            courseId: course.id,
          },
        },
      });

      if (existing && existing.status === CourseEnrollmentStatus.ENROLLED) {
        throw new ConflictException('Already enrolled in this course');
      }

      // 3. Check capacity
      const currentEnrollmentCount = await tx.enrollment.count({
        where: {
          courseId: course.id,
          status: CourseEnrollmentStatus.ENROLLED,
        },
      });

      if (currentEnrollmentCount >= course.capacity) {
        throw new ConflictException('Course is full');
      }

      // 4. Create or update enrollment
      if (existing) {
        return tx.enrollment.update({
          where: { id: existing.id },
          data: { status: CourseEnrollmentStatus.ENROLLED },
        });
      } else {
        return tx.enrollment.create({
          data: {
            studentId: student.id,
            courseId: course.id,
            status: CourseEnrollmentStatus.ENROLLED,
          },
        });
      }
    });
  }

  async dropCourse(keycloakId: string, enrollmentId: string) {
    const student = await this.prisma.student.findUnique({
      where: { keycloakId },
    });
    if (!student) throw new NotFoundException('Student not found');

    const enrollment = await this.prisma.enrollment.findUnique({
      where: { id: enrollmentId },
    });

    if (!enrollment || enrollment.studentId !== student.id) {
      throw new NotFoundException('Enrollment record not found');
    }

    return this.prisma.enrollment.update({
      where: { id: enrollmentId },
      data: { status: CourseEnrollmentStatus.DROPPED },
    });
  }

  async getStudentSchedule(keycloakId: string) {
    const student = await this.prisma.student.findUnique({
      where: { keycloakId },
    });
    if (!student) throw new NotFoundException('Student not found');

    return this.prisma.enrollment.findMany({
      where: {
        studentId: student.id,
        status: CourseEnrollmentStatus.ENROLLED,
      },
      include: {
        course: {
          include: {
            program: true,
            lecturer: { include: { profile: true } },
          },
        },
      },
    });
  }
}
