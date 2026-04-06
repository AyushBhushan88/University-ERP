import { Module, Global } from '@nestjs/common';
import { FacultiesController } from './controllers/faculties.controller';
import { DepartmentsController } from './controllers/departments.controller';
import { ProgramsController } from './controllers/programs.controller';
import { CoursesController } from './controllers/courses.controller';
import { OrganizationService } from './services/organization.service';
import { PrismaService } from '../common/prisma/prisma.service';

@Global()
@Module({
  controllers: [FacultiesController, DepartmentsController, ProgramsController, CoursesController],
  providers: [OrganizationService, PrismaService],
  exports: [OrganizationService],
})
export class OrganizationModule {}
