import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ProductosController } from './productos.controller';
import { ProductosProxy } from '../proxy/productos.proxy';

@Module({
  imports: [HttpModule],
  controllers: [ProductosController],
  providers: [ProductosProxy],
  exports: [ProductosProxy],
})
export class ProductosModule {}
