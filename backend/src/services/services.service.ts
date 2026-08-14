import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private serviceRepository: Repository<Service>,
  ) {}

  // Alle actieve services ophalen (voor publieke pagina)
  findAll(): Promise<Service[]> {
    return this.serviceRepository.find({
      where: { isActive: true },
    });
  }

  // Alle services ophalen inclusief inactieve (voor admin)
  findAllAdmin(): Promise<Service[]> {
    return this.serviceRepository.find();
  }

  // Één service ophalen op ID
  async findOne(id: number): Promise<Service> {
    const service = await this.serviceRepository.findOne({ where: { id } });
    if (!service) {
      throw new NotFoundException(`Service met ID ${id} niet gevonden`);
    }
    return service;
  }

  // Nieuwe service aanmaken
  create(data: Partial<Service>): Promise<Service> {
    const service = this.serviceRepository.create(data);
    return this.serviceRepository.save(service);
  }

  // Service updaten
  async update(id: number, data: Partial<Service>): Promise<Service> {
    await this.findOne(id); // gooit NotFoundException als niet gevonden
    await this.serviceRepository.update(id, data);
    return this.findOne(id);
  }

  // Service verwijderen
  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.serviceRepository.delete(id);
  }
}