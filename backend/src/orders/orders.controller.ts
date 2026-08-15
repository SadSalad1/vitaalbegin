import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
  Headers,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './create-order.dto';
import { Order, OrderStatus } from './order.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Bestelling plaatsen op basis van de winkelmand van de klant (checkout, geen login nodig)
  @Post()
  create(
    @Headers('x-cart-token') cartToken: string,
    @Body() data: CreateOrderDto,
  ): Promise<Order> {
    return this.ordersService.createFromCart(cartToken, data);
  }

  // Alleen admin mag alle bestellingen zien
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }

  // Klant kan zijn eigen bestellingen opvragen op basis van e-mailadres — vereist login,
  // anders kon eender wie via een willekeurig e-mailadres andermans bestellingen bekijken.
  @UseGuards(JwtAuthGuard)
  @Get('my')
  findByEmail(@Query('email') email: string): Promise<Order[]> {
    return this.ordersService.findByEmail(email);
  }

  // Vereist login — anders kon eender wie een bestelling van een ander bekijken door
  // simpelweg het ID in de URL te veranderen.
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Order> {
    return this.ordersService.findOne(id);
  }

  // Alleen admin mag de status van een bestelling aanpassen (bv. "shipped")
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Put(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: OrderStatus,
  ): Promise<Order> {
    return this.ordersService.updateStatus(id, status);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.ordersService.remove(id);
  }
}
