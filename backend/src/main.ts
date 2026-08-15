import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { mkdirSync } from 'fs';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // CORS instellen zodat Angular requests mag sturen
  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Zorg dat de uploads-map bestaat vóór er iets naar weggeschreven wordt
  mkdirSync(join(__dirname, '..', 'uploads', 'products'), { recursive: true });

  // Geüploade productafbeeldingen statisch serveren op /uploads/...
  app.useStaticAssets(join(__dirname, '..', 'uploads'), { prefix: '/uploads' });

  // Globaal prefix voor alle routes: /api/appointments, /api/products...
  app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('🚀 Backend draait op http://localhost:3000');
}
bootstrap();