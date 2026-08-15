import { IsOptional, IsString } from 'class-validator';

// Gegevens die een ingelogde klant zelf kan aanpassen aan zijn profiel
export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  street?: string;

  @IsString()
  @IsOptional()
  postalCode?: string;

  @IsString()
  @IsOptional()
  city?: string;
}
