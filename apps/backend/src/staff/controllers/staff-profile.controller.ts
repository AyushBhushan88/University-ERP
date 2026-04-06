import { Controller, Get, Body, Patch } from '@nestjs/common';
import { Roles, AuthenticatedUser } from 'nest-keycloak-connect';
import { StaffService } from '../services/staff.service';

@Controller('staff-profile')
export class StaffProfileController {
  constructor(private readonly staffService: StaffService) {}

  @Get('me')
  @Roles({ roles: ['realm:Faculty'] })
  async getMyProfile(@AuthenticatedUser() user: any) {
    return this.staffService.getStaffByField('keycloakId', user.sub);
  }

  @Patch('me')
  @Roles({ roles: ['realm:Faculty'] })
  async updateMyProfile(
    @AuthenticatedUser() user: any,
    @Body() data: {
      firstName?: string;
      lastName?: string;
      phone?: string;
      address?: string;
      bio?: string;
    },
  ) {
    const staff = await this.staffService.getStaffByField('keycloakId', user.sub);
    return this.staffService.updateProfile(staff.id, data);
  }
}
