import { Module } from '@nestjs/common';
import { StudentController } from './controllers/student.controller';
import { StudentProfileController } from './controllers/student-profile.controller';
import { StudentService } from './services/student.service';
import { PrismaService } from '../common/prisma/prisma.service';

@Module({
  controllers: [StudentController, StudentProfileController],
  providers: [StudentService, PrismaService],
  exports: [StudentService],
})
export class StudentModule {}
