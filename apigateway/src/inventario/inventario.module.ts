import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { InventarioController } from './inventario.controller';
import { InventarioProxy } from '../proxy/inventario.proxy';
import { ProductosModule } from '../productos/productos.module';

@Module({
  imports: [HttpModule, ProductosModule],
  controllers: [InventarioController],
  providers: [InventarioProxy],
  exports: [InventarioProxy],
})
export class InventarioModule {}
