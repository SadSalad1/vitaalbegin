import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CustomerProfile } from './customer-profile.entity';
import { UpdateProfileDto } from './update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(CustomerProfile)
    private profileRepository: Repository<CustomerProfile>,
  ) {}

  // Haalt het profiel van een ingelogde klant op (of null als die nog nooit iets bestelde/invulde)
  findByAuth0UserId(auth0UserId: string): Promise<CustomerProfile | null> {
    return this.profileRepository.findOne({ where: { auth0UserId } });
  }

  // Klant past zijn eigen gegevens aan
  async upsert(auth0UserId: string, data: UpdateProfileDto): Promise<CustomerProfile> {
    const existing = await this.findByAuth0UserId(auth0UserId);
    const profile = this.profileRepository.create({
      ...(existing ?? {}),
      ...data,
      auth0UserId,
    });
    return this.profileRepository.save(profile);
  }

  // Wordt automatisch aangeroepen bij elke bestelling van een ingelogde klant, zodat het
  // profiel altijd de laatst gebruikte adresgegevens bevat — zonder dat de klant hiervoor
  // een aparte instellingenpagina moet invullen.
  upsertFromOrder(
    auth0UserId: string,
    data: { phone?: string; street: string; postalCode: string; city: string },
  ): Promise<CustomerProfile> {
    return this.upsert(auth0UserId, data);
  }
}
