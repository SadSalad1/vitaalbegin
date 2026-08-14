import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepository: Repository<Appointment>,
  ) {}

  // Alle afspraken (admin)
  findAll(): Promise<Appointment[]> {
    return this.appointmentRepository.find({
      relations: ['service'], // laad ook de gekoppelde service mee
      order: { appointmentDate: 'ASC' },
    });
  }

  // Afspraken van één specifieke gebruiker (op email)
  findByEmail(email: string): Promise<Appointment[]> {
    return this.appointmentRepository.find({
      where: { clientEmail: email },
      relations: ['service'],
      order: { appointmentDate: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Appointment> {
    const appointment = await this.appointmentRepository.findOne({
      where: { id },
      relations: ['service'],
    });
    if (!appointment) {
      throw new NotFoundException(`Afspraak met ID ${id} niet gevonden`);
    }
    return appointment;
  }

  create(data: Partial<Appointment>): Promise<Appointment> {
    const appointment = this.appointmentRepository.create(data);
    return this.appointmentRepository.save(appointment);
  }

  async update(id: number, data: Partial<Appointment>): Promise<Appointment> {
    await this.findOne(id);
    await this.appointmentRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.appointmentRepository.delete(id);
  }
}