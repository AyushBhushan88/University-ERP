import { Module } from '@nestjs/common';
import { StaffService } from './services/staff.service';
import { StaffController } from './controllers/staff.controller';
import { StaffProfileController } from './controllers/staff-profile.controller';
import { PrismaService } from '../common/prisma/prisma.service';

@Module({
  controllers: [StaffController, StaffProfileController],
  providers: [StaffService, PrismaService],
  exports: [StaffService],
})
export class StaffModule {}
