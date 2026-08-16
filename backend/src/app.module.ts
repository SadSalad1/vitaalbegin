import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Product } from './products/product.entity';
import { Cart } from './cart/cart.entity';
import { CartItem } from './cart/cart-item.entity';
import { Order } from './orders/order.entity';
import { OrderItem } from './orders/order-item.entity';
import { CustomerProfile } from './profile/customer-profile.entity';
import { ContactMessage } from './contact/contact-message.entity';
import { Category } from './categories/category.entity';
import { ProductsModule } from './products/product.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/order.module';
import { AuthModule } from './auth/auth.module';
import { ContactModule } from './contact/contact.module';
import { ProfileModule } from './profile/profile.module';
import { CategoriesModule } from './categories/categories.module';


@Module({
  imports: [
    // Stap 1: Laad .env bestand globaal in de hele app
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Stap 2: Verbind met SQL Server via TypeORM
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: 'sqlserver',        // naam van de Docker service!
        port: 1433,
        username: 'sa',
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [Product, Cart, CartItem, Order, OrderItem, CustomerProfile, ContactMessage, Category],
        synchronize: true,        // automatisch tabellen aanmaken
        retryAttempts: 10,       // probeer 10 keer opnieuw
        retryDelay: 3000,        // wacht 3 seconden tussen pogingen
        options: {
          encrypt: false,         // geen SSL nodig lokaal
          trustServerCertificate: true,
        },
      }),
    }),
    AuthModule,
    ProductsModule,
    CartModule,
    OrdersModule,
    ContactModule,
    ProfileModule,
    CategoriesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
