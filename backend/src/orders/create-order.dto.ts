import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';

// Gegevens die de klant meestuurt bij het plaatsen van een bestelling (checkout)
export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerName: string;

  @IsEmail()
  customerEmail: string;

  @IsString()
  @IsOptional()
  customerPhone?: string;

  @IsString()
  @IsNotEmpty()
  street: string;

  @IsString()
  @IsNotEmpty()
  postalCode: string;

  @IsString()
  @IsNotEmpty()
  city: string;
}
