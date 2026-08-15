import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Headers,
  BadRequestException,
} from '@nestjs/common';
import { CartService } from './cart.service';
import { Cart } from './cart.entity';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // De frontend genereert zelf een uniek cartToken (bv. via uuid) en stuurt dit mee als header,
  // zo werkt de winkelmand ook zonder ingelogde gebruiker.
  private requireToken(cartToken?: string): string {
    if (!cartToken) {
      throw new BadRequestException('Header "x-cart-token" is verplicht.');
    }
    return cartToken;
  }

  @Get()
  findCart(@Headers('x-cart-token') cartToken: string): Promise<Cart> {
    return this.cartService.findOrCreate(this.requireToken(cartToken));
  }

  @Post('items')
  addItem(
    @Headers('x-cart-token') cartToken: string,
    @Body() body: { productId: number; quantity: number },
  ): Promise<Cart> {
    return this.cartService.addItem(this.requireToken(cartToken), body.productId, body.quantity);
  }

  @Put('items/:id')
  updateItem(
    @Headers('x-cart-token') cartToken: string,
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { quantity: number },
  ): Promise<Cart> {
    return this.cartService.updateItemQuantity(this.requireToken(cartToken), id, body.quantity);
  }

  @Delete('items/:id')
  removeItem(
    @Headers('x-cart-token') cartToken: string,
    @Param('id', ParseIntPipe) id: number,
  ): Promise<Cart> {
    return this.cartService.removeItem(this.requireToken(cartToken), id);
  }

  @Delete()
  clear(@Headers('x-cart-token') cartToken: string): Promise<void> {
    return this.cartService.clear(this.requireToken(cartToken));
  }
}
