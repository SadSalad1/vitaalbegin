import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Zelfde controle als JwtAuthGuard, maar verplicht geen login: als er geen (geldig)
// token wordt meegestuurd, laat dit request gewoon door zonder `req.user` — zo blijft
// bestellen als gast mogelijk. Is er wél een geldig token, dan wordt `req.user` gevuld
// zodat we de bestelling aan die ingelogde klant kunnen koppelen (zie OrdersController).
@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err: any, user: any) {
    return user || null;
  }
}
