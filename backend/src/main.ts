import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import { mkdirSync } from 'fs';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // CORS instellen zodat Angular requests mag sturen
  // "x-cart-token" moet hier expliciet bij: zonder deze header in de whitelist blokkeert de
  // browser (CORS-preflight) elke winkelmand-aanroep vanuit de frontend stilzwijgend, wat er
  // voor de gebruiker uitziet als een gewone "niet gelukt"-netwerkfout.
  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-cart-token'],
  });

  // Valideert + zuivert alle inkomende DTO's (bv. CreateOrderDto bij checkout) op basis van
  // de class-validator decorators. Zonder deze pipe hadden die decorators geen enkel effect.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Zorg dat de uploads-map bestaat vóór er iets naar weggeschreven wordt
  mkdirSync(join(__dirname, '..', 'uploads', 'products'), { recursive: true });

  // Geüploade productafbeeldingen statisch serveren op /uploads/...
  app.useStaticAssets(join(__dirname, '..', 'uploads'), { prefix: '/uploads' });

  // Globaal prefix voor alle routes: /api/products, /api/cart, /api/orders...
  app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('🚀 Backend draait op http://localhost:3000');
}
bootstrap();