import 'reflect-metadata';
import { Test, TestingModule } from '@nestjs/testing';
import { StaffService } from './staff.service';
import { PrismaService } from '../../common/prisma/prisma.service';
import { StaffDesignation } from '../../common/prisma/generated/client/client';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { describe, it, expect, beforeEach, vi } from 'vitest';

describe('StaffService', () => {
  let service: StaffService;
  let prisma: PrismaService;

  const mockPrisma = {
    staff: {
      create: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    staffProfile: {
      update: vi.fn(),
    },
    course: {
      update: vi.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StaffService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<StaffService>(StaffService);
    prisma = module.get<PrismaService>(PrismaService);
    // Manually assign to ensure it's not undefined in test
    (service as any).prisma = mockPrisma;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createStaff', () => {
    const createData = {
      keycloakId: 'uuid-1',
      staffId: 'FAC-001',
      departmentId: 'dep-1',
      designation: 'LECTURER' as StaffDesignation,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@uni.edu',
    };

    it('should create a staff member successfully', async () => {
      mockPrisma.staff.create.mockResolvedValue({ id: 'staff-1', ...createData });

      const result = await service.createStaff(createData);

      expect(result.id).toBe('staff-1');
      expect(mockPrisma.staff.create).toHaveBeenCalled();
    });

    it('should throw ConflictException on duplicate', async () => {
      mockPrisma.staff.create.mockRejectedValue(new Error('Unique constraint failed'));

      await expect(service.createStaff(createData)).rejects.toThrow(ConflictException);
    });
  });

  describe('getStaffById', () => {
    it('should return a staff member if found', async () => {
      const mockStaff = { id: 'staff-1', staffId: 'FAC-001' };
      mockPrisma.staff.findUnique.mockResolvedValue(mockStaff);

      const result = await service.getStaffById('staff-1');

      expect(result).toEqual(mockStaff);
    });

    it('should throw NotFoundException if not found', async () => {
      mockPrisma.staff.findUnique.mockResolvedValue(null);

      await expect(service.getStaffById('non-existent')).rejects.toThrow(NotFoundException);
    });
  });

  describe('assignCourse', () => {
    it('should update course with lecturerId', async () => {
      mockPrisma.course.update.mockResolvedValue({ id: 'course-1', lecturerId: 'staff-1' });

      const result = await service.assignCourse('staff-1', 'course-1');

      expect(result.lecturerId).toBe('staff-1');
      expect(mockPrisma.course.update).toHaveBeenCalledWith({
        where: { id: 'course-1' },
        data: { lecturerId: 'staff-1' },
      });
    });
  });
});
