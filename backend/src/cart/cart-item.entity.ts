import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Cart } from './cart.entity';
import { Product } from '../products/product.entity';

@Entity('cart_items')
export class CartItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
  cart: Cart;

  // eager: true zodat de productinfo (naam, prijs, ...) altijd meekomt bij het opvragen van de winkelmand
  @ManyToOne(() => Product, { eager: true })
  product: Product;

  @Column()
  quantity: number;
}
