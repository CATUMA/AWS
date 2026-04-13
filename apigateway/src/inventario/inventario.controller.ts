import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  BadRequestException,
} from '@nestjs/common';
import { InventarioProxy } from '../proxy/inventario.proxy';
import { ProductosProxy } from '../proxy/productos.proxy';
import { AjusteStockDto } from './dto/ajuste-stock.dto';

@Controller('inventario')
export class InventarioController {
  constructor(
    private readonly inventarioProxy: InventarioProxy,
    private readonly productosProxy: ProductosProxy,
  ) {}

  @Get()
  async findAll() {
    return await this.inventarioProxy.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return await this.inventarioProxy.findOne(id);
  }

  @Get('producto/:productoId')
  async findByProducto(@Param('productoId', ParseIntPipe) productoId: number) {
    return await this.inventarioProxy.findByProducto(productoId);
  }

  @Get('producto/:productoId/resumen')
  async getResumenStock(@Param('productoId', ParseIntPipe) productoId: number) {
    return await this.inventarioProxy.getResumenStock(productoId);
  }

  @Post('ajuste')
  async ajustarStock(@Body() ajusteDto: AjusteStockDto) {
    const { productoId, tipo, cantidad, descripcion } = ajusteDto;

    // 1. Obtener producto actual (valida existencia)
    const producto = await this.productosProxy.findOne(productoId);

    // 2. Calcular stocks
    const stockAnterior = Number(producto.stock);
    const stockResultante =
      tipo === 'entrada'
        ? stockAnterior + cantidad
        : stockAnterior - cantidad;

    // 3. Validar stock negativo
    if (stockResultante < 0) {
      throw new BadRequestException(
        `Stock insuficiente. Stock actual: ${stockAnterior}, cantidad solicitada: ${cantidad}`,
      );
    }

    // 4. Actualizar stock en apiproducto
    await this.productosProxy.updateStock(
      productoId,
      tipo === 'entrada' ? cantidad : -cantidad,
    );

    // 5. Registrar movimiento en apinventario
    const movimiento = await this.inventarioProxy.registrarMovimiento({
      productoId,
      tipo,
      cantidad,
      stockAnterior,
      stockResultante,
      descripcion,
    });

    // 6. Retornar respuesta compuesta
    return {
      mensaje: 'Ajuste de stock registrado correctamente',
      stockAnterior,
      stockResultante,
      movimiento,
    };
  }
}
