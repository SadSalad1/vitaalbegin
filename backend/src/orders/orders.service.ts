import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartService } from '../cart/cart.service';
import { CreateOrderDto } from './create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    private cartService: CartService,
  ) {}

  // Maakt een bestelling aan op basis van de inhoud van de winkelmand en leegt nadien de mand
  async createFromCart(cartToken: string, data: CreateOrderDto): Promise<Order> {
    if (!cartToken) {
      throw new BadRequestException('Header "x-cart-token" is verplicht.');
    }
    const cart = await this.cartService.findOrCreate(cartToken);
    if (!cart.items.length) {
      throw new BadRequestException('Winkelmand is leeg.');
    }

    let totalPrice = 0;
    const items = cart.items.map((cartItem) => {
      const price = Number(cartItem.product.price);
      totalPrice += price * cartItem.quantity;
      return this.orderItemRepository.create({
        product: cartItem.product,
        quantity: cartItem.quantity,
        price,
      });
    });

    const order = this.orderRepository.create({
      ...data,
      status: OrderStatus.PENDING,
      totalPrice,
      items,
    });

    const savedOrder = await this.orderRepository.save(order);
    await this.cartService.clear(cartToken);
    return savedOrder;
  }

  // Alle bestellingen (admin)
  findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }

  // Bestellingen van één klant, op e-mailadres
  findByEmail(email: string): Promise<Order[]> {
    return this.orderRepository.find({
      where: { customerEmail: email },
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Order> {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['items', 'items.product'],
    });
    if (!order) {
      throw new NotFoundException(`Bestelling met ID ${id} niet gevonden`);
    }
    return order;
  }

  // Status aanpassen (bv. van "pending" naar "shipped")
  async updateStatus(id: number, status: OrderStatus): Promise<Order> {
    await this.findOne(id);
    await this.orderRepository.update(id, { status });
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.orderRepository.delete(id);
  }
}
