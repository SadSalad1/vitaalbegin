import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Appointment } from '../appointments/appointment.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;                    // bv. "Acupunctuur", "Borstvoedingsbegeleiding"

  @Column('text')
  description: string;             // lange beschrijving

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;                   // prijs in euro

  @Column()
  duration: number;                // duur in minuten, bv. 60

  @Column({ default: true })
  isActive: boolean;               // actief/inactief zetten zonder te verwijderen

  @OneToMany(() => Appointment, appointment => appointment.service)
  appointments: Appointment[];     // een service kan meerdere afspraken hebben
}