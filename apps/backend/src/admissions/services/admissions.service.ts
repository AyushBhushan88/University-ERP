import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { ApplicationStatus } from '../../common/prisma/generated/client/client';

@Injectable()
export class AdmissionsService {
  constructor(private prisma: PrismaService) {}

  async submitApplication(data: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    programId: string;
    documents?: string[];
  }) {
    return this.prisma.application.create({
      data: {
        ...data,
        status: ApplicationStatus.SUBMITTED,
      },
      include: { program: true },
    });
  }

  async getAllApplications(filters?: { status?: ApplicationStatus; programId?: string }) {
    return this.prisma.application.findMany({
      where: {
        status: filters?.status,
        programId: filters?.programId,
      },
      include: { program: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getApplicationById(id: string) {
    const application = await this.prisma.application.findUnique({
      where: { id },
      include: { program: true },
    });
    if (!application) throw new NotFoundException('Application not found');
    return application;
  }

  async updateStatus(id: string, data: { status: ApplicationStatus; reviewNotes?: string }) {
    return this.prisma.application.update({
      where: { id },
      data,
    });
  }
}
