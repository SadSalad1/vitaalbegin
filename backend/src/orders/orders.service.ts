import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CartService } from '../cart/cart.service';
import { ProfileService } from '../profile/profile.service';
import { CreateOrderDto } from './create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
    private cartService: CartService,
    private profileService: ProfileService,
  ) {}

  // Maakt een bestelling aan op basis van de inhoud van de winkelmand en leegt nadien de mand.
  // auth0UserId is verplicht: de controller staat dit endpoint enkel toe voor ingelogde klanten
  // (JwtAuthGuard) — gasten kunnen wel winkelen, maar niet meer effectief afrekenen.
  async createFromCart(cartToken: string, data: CreateOrderDto, auth0UserId: string): Promise<Order> {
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
      auth0UserId,
      status: OrderStatus.PENDING,
      totalPrice,
      items,
    });

    const savedOrder = await this.orderRepository.save(order);
    await this.cartService.clear(cartToken);

    // Profiel bijwerken met de adresgegevens van deze bestelling, zodat het checkout-formulier
    // de volgende keer vooraf ingevuld kan worden voor deze (verplicht ingelogde) klant.
    await this.profileService.upsertFromOrder(auth0UserId, {
      phone: data.customerPhone,
      street: data.street,
      postalCode: data.postalCode,
      city: data.city,
    });

    return savedOrder;
  }

  // Alle bestellingen (admin)
  findAll(): Promise<Order[]> {
    return this.orderRepository.find({
      relations: ['items', 'items.product'],
      order: { createdAt: 'DESC' },
    });
  }

  // Bestellingen van één ingelogde klant, op Auth0-ID (sub) — niet op e-mailadres, dat de
  // klant zelf zou kunnen meesturen.
  findByAuth0UserId(auth0UserId: string): Promise<Order[]> {
    return this.orderRepository.find({
      where: { auth0UserId },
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
