import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './cart.entity';
import { CartItem } from './cart-item.entity';
import { ProductsService } from '../products/products.service';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
    private productsService: ProductsService,
  ) {}

  // Haalt de winkelmand op via het cartToken, of maakt er een nieuwe aan als die nog niet bestaat
  async findOrCreate(cartToken: string): Promise<Cart> {
    let cart = await this.cartRepository.findOne({
      where: { cartToken },
      relations: ['items', 'items.product'],
    });
    if (!cart) {
      cart = this.cartRepository.create({ cartToken, items: [] });
      cart = await this.cartRepository.save(cart);
    }
    return cart;
  }

  // Voegt een product toe aan de winkelmand, of verhoogt het aantal als het al in de mand zit
  async addItem(cartToken: string, productId: number, quantity: number): Promise<Cart> {
    if (!quantity || quantity < 1) {
      throw new BadRequestException('Aantal moet minstens 1 zijn.');
    }
    const cart = await this.findOrCreate(cartToken);
    const product = await this.productsService.findOne(productId);

    const existingItem = cart.items.find((item) => item.product.id === product.id);
    if (existingItem) {
      existingItem.quantity += quantity;
      await this.cartItemRepository.save(existingItem);
    } else {
      const newItem = this.cartItemRepository.create({ cart, product, quantity });
      await this.cartItemRepository.save(newItem);
    }
    return this.findOrCreate(cartToken);
  }

  async updateItemQuantity(cartToken: string, itemId: number, quantity: number): Promise<Cart> {
    if (!quantity || quantity < 1) {
      throw new BadRequestException('Aantal moet minstens 1 zijn.');
    }
    const cart = await this.findOrCreate(cartToken);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) {
      throw new NotFoundException(`Item met ID ${itemId} niet gevonden in winkelmand.`);
    }
    item.quantity = quantity;
    await this.cartItemRepository.save(item);
    return this.findOrCreate(cartToken);
  }

  async removeItem(cartToken: string, itemId: number): Promise<Cart> {
    const cart = await this.findOrCreate(cartToken);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) {
      throw new NotFoundException(`Item met ID ${itemId} niet gevonden in winkelmand.`);
    }
    await this.cartItemRepository.remove(item);
    return this.findOrCreate(cartToken);
  }

  // Leegt de winkelmand volledig (bv. na het plaatsen van een bestelling)
  async clear(cartToken: string): Promise<void> {
    const cart = await this.findOrCreate(cartToken);
    if (cart.items.length) {
      await this.cartItemRepository.remove(cart.items);
    }
  }
}
