import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

// Eén ingevuld contactformulier. Wordt gewoon in de database bewaard i.p.v. gemaild —
// Inge bekijkt binnenkomende berichten in het beheerpaneel (/admin/contact), zo is er geen
// SMTP-configuratie (Gmail-app-wachtwoord, poorten, ...) meer nodig om dit te laten werken.
@Entity('contact_messages')
export class ContactMessage {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  naam: string;

  @Column()
  email: string;

  @Column({ nullable: true })
  telefoon: string;

  @Column('text')
  bericht: string;

  // Zodat Inge in het overzicht kan zien welke berichten ze al bekeken heeft
  @Column({ default: false })
  gelezen: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
