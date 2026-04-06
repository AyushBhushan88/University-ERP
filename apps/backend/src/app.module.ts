import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import {
  KeycloakConnectModule,
  ResourceGuard,
  RoleGuard,
  AuthGuard,
} from 'nest-keycloak-connect';
import { PrismaService } from './common/prisma/prisma.service';
import { OrganizationModule } from './organization/organization.module';
import { StudentModule } from './student/student.module';
import { StaffModule } from './staff/staff.module';
import { AdmissionsModule } from './admissions/admissions.module';
import { EnrollmentModule } from './enrollment/enrollment.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    KeycloakConnectModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        authServerUrl: 'http://localhost:8080',
        realm: 'university-erp',
        clientId: 'web-portal',
        secret: '', // Public client
        logLevels: ['verbose'],
        useNestLogger: true,
      }),
    }),
    OrganizationModule,
    StudentModule,
    StaffModule,
    AdmissionsModule,
    EnrollmentModule,
  ],
  providers: [
    PrismaService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: ResourceGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
  exports: [PrismaService],
})
export class AppModule {}
