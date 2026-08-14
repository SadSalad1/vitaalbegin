import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class ContactDto {
  @IsString()
  @IsNotEmpty()
  naam: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  telefoon?: string;

  @IsString()
  @IsNotEmpty()
  bericht: string;
}
