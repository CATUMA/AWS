import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import servicesConfig from './config/services.config';
import { ProductosModule } from './productos/productos.module';
import { InventarioModule } from './inventario/inventario.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [servicesConfig],
    }),
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
    }),
    ProductosModule,
    InventarioModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
