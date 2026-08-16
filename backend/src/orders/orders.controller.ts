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
  ForbiddenException,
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

  // Bestelling plaatsen op basis van de winkelmand van de klant (checkout). Login is verplicht:
  // JwtAuthGuard zorgt dat er sowieso een geldig token + req.user.sub is vóór deze method draait,
  // zo kan niemand meer als gast bestellen — winkelen/de mand vullen kan wel nog zonder login.
  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Headers('x-cart-token') cartToken: string,
    @Body() data: CreateOrderDto,
    @Req() req: any,
  ): Promise<Order> {
    return this.ordersService.createFromCart(cartToken, data, req.user.sub);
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

  // Vereist login, en de bestelling moet ofwel van de ingelogde klant zelf zijn, ofwel moet
  // die klant admin zijn. Dit kan niet via een combinatie van guards (die worden met EN
  // gecombineerd), want we hebben net een OF-check nodig: eigenaar VAN de bestelling, OF
  // admin — een admin is dan ingelogd als zichzelf (met de admin-rol), niet als de klant.
  // Zonder deze check kon eender welke ingelogde gebruiker andermans bestelling bekijken door
  // simpelweg het ID in de URL te veranderen.
  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any): Promise<Order> {
    const order = await this.ordersService.findOne(id);
    const roles: string[] = req.user['https://vitaalbegin-api/roles'] || [];
    const isAdmin = roles.includes('admin');
    const isOwner = order.auth0UserId === req.user.sub;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('Je hebt geen toegang tot deze bestelling.');
    }
    return order;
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
