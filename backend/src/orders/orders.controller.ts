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
  Req,
  UseGuards,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './create-order.dto';
import { Order, OrderStatus } from './order.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { OptionalJwtAuthGuard } from '../auth/optional-jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // Bestelling plaatsen op basis van de winkelmand van de klant (checkout, geen login nodig).
  // OptionalJwtAuthGuard: is de klant toch ingelogd, dan zit req.user gevuld en koppelen we
  // de bestelling meteen aan die gebruiker — zonder dat inloggen verplicht wordt.
  @UseGuards(OptionalJwtAuthGuard)
  @Post()
  create(
    @Headers('x-cart-token') cartToken: string,
    @Body() data: CreateOrderDto,
    @Req() req: any,
  ): Promise<Order> {
    return this.ordersService.createFromCart(cartToken, data, req.user?.sub);
  }

  // Alleen admin mag alle bestellingen zien
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @Get()
  findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }

  // Klant kan zijn eigen bestellingen opvragen — gekoppeld via het Auth0-ID (sub) uit het
  // gevalideerde JWT, niet via een e-mailadres dat de klant zelf zou meesturen. Zo kan
  // niemand door het query-parameter aan te passen andermans bestellingen opvragen.
  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMine(@Req() req: any): Promise<Order[]> {
    return this.ordersService.findByAuth0UserId(req.user.sub);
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
