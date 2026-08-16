import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContactMessage } from './contact-message.entity';
import { ContactDto } from './contact.dto';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage)
    private contactRepository: Repository<ContactMessage>,
  ) {}

  // Bericht opslaan in de database. Geen mail meer nodig — Inge bekijkt binnenkomende
  // berichten rechtstreeks in het beheerpaneel.
  async send(dto: ContactDto): Promise<void> {
    const message = this.contactRepository.create(dto);
    await this.contactRepository.save(message);
  }

  // Alle berichten (admin), nieuwste eerst
  findAll(): Promise<ContactMessage[]> {
    return this.contactRepository.find({ order: { createdAt: 'DESC' } });
  }

  async markAsRead(id: number): Promise<ContactMessage> {
    const message = await this.findOne(id);
    message.gelezen = true;
    return this.contactRepository.save(message);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.contactRepository.delete(id);
  }

  private async findOne(id: number): Promise<ContactMessage> {
    const message = await this.contactRepository.findOne({ where: { id } });
    if (!message) {
      throw new NotFoundException(`Bericht met ID ${id} niet gevonden`);
    }
    return message;
  }
}
