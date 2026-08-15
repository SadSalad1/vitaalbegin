import { Controller, Get, Put, Body, UseGuards, Req } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './update-profile.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CustomerProfile } from './customer-profile.entity';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  // Eigen profiel opvragen — bv. om het checkout-formulier vooraf in te vullen voor
  // een terugkerende, ingelogde klant.
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMine(@Req() req: any): Promise<CustomerProfile | null> {
    return this.profileService.findByAuth0UserId(req.user.sub);
  }

  // Eigen profiel manueel aanpassen
  @UseGuards(JwtAuthGuard)
  @Put('me')
  updateMine(@Req() req: any, @Body() data: UpdateProfileDto): Promise<CustomerProfile> {
    return this.profileService.upsert(req.user.sub, data);
  }
}
