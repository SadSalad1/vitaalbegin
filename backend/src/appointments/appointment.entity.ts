import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Service } from '../services/service.entity';

export enum AppointmentStatus {
  PENDING = 'pending',       // wacht op bevestiging
  CONFIRMED = 'confirmed',   // bevestigd
  CANCELLED = 'cancelled',   // geannuleerd
}

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  clientName: string;

  @Column()
  clientEmail: string;

  @Column()
  clientPhone: string;

  @Column('datetime')
  appointmentDate: Date;           // datum + tijdstip van de afspraak

  @Column({
    type: 'varchar',
    default: AppointmentStatus.PENDING,
  })
  status: AppointmentStatus;

  @Column({ nullable: true })
  notes: string;                   // opmerkingen van de cliënt

  @Column()
  location: string;                // "Westerlo" of "Turnhout"

  @CreateDateColumn()
  createdAt: Date;                 // automatisch ingevuld bij aanmaken

  @ManyToOne(() => Service, service => service.appointments)
  service: Service;                // welke behandeling werd geboekt
}