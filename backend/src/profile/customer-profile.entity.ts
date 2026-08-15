import { Entity, PrimaryGeneratedColumn, Column, Index, UpdateDateColumn } from 'typeorm';

// Bewaart de laatst gekende adresgegevens van een ingelogde klant, gekoppeld op het
// Auth0-ID (sub) uit het token. Auth0 zelf bewaart geen adres/telefoon — dat hoort
// thuis in onze eigen database, niet in Auth0.
@Entity('customer_profiles')
export class CustomerProfile {
  @PrimaryGeneratedColumn()
  id: number;

  @Index({ unique: true })
  @Column()
  auth0UserId: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  street: string;

  @Column({ nullable: true })
  postalCode: string;

  @Column({ nullable: true })
  city: string;

  @UpdateDateColumn()
  updatedAt: Date;
}
