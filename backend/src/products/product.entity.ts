import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;                    // bv. "Biologische Tepelbalsem"

  @Column('text')
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  stock: number;                   // aantal in voorraad

  @Column({ nullable: true })
  imageUrl: string;                // link naar productafbeelding

  @Column()
  category: string;                // bv. "mama-verzorging", "voeding"

  @Column({ default: true })
  isActive: boolean;
}