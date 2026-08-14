import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS instellen zodat Angular requests mag sturen
  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  // Globaal prefix voor alle routes: /api/appointments, /api/products...
  app.setGlobalPrefix('api');

  await app.listen(3000);
  console.log('🚀 Backend draait op http://localhost:3000');
}
bootstrap();