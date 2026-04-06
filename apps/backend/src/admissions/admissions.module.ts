import { Module } from '@nestjs/common';
import { AdmissionsService } from './services/admissions.service';
import { AdmissionsController } from './controllers/admissions.controller';
import { PrismaService } from '../common/prisma/prisma.service';

@Module({
  controllers: [AdmissionsController],
  providers: [AdmissionsService, PrismaService],
  exports: [AdmissionsService],
})
export class AdmissionsModule {}
