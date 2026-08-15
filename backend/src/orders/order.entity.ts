import { Entity, PrimaryGeneratedColumn, Column, Index, OneToMany, CreateDateColumn } from 'typeorm';
import { OrderItem } from './order-item.entity';

export enum OrderStatus {
  PENDING = 'pending',       // besteld, nog niet betaald
  PAID = 'paid',              // betaald
  SHIPPED = 'shipped',        // verzonden
  COMPLETED = 'completed',    // afgehandeld
  CANCELLED = 'cancelled',    // geannuleerd
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  customerName: string;

  @Column()
  customerEmail: string;

  // Auth0-ID (sub) van de klant, enkel gevuld als de bestelling geplaatst werd terwijl
  // de klant ingelogd was. Blijft leeg bij een gast-bestelling. Wordt gebruikt om
  // "mijn bestellingen" te tonen zonder te vertrouwen op een zelf meegestuurd e-mailadres.
  @Index()
  @Column({ nullable: true })
  auth0UserId: string;

  @Column({ nullable: true })
  customerPhone: string;

  @Column()
  street: string;

  @Column()
  postalCode: string;

  @Column()
  city: string;

  @Column({
    type: 'varchar',
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column('decimal', { precision: 10, scale: 2 })
  totalPrice: number;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items: OrderItem[];

  @CreateDateColumn()
  createdAt: Date;
}
