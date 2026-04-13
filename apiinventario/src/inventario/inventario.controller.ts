import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';
import { Movimiento } from './entities/movimiento.entity';

@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Get()
  async findAll(): Promise<Movimiento[]> {
    return await this.inventarioService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Movimiento> {
    return await this.inventarioService.findOne(id);
  }

  @Get('producto/:productoId')
  async findByProducto(
    @Param('productoId', ParseIntPipe) productoId: number,
  ): Promise<Movimiento[]> {
    return await this.inventarioService.findByProducto(productoId);
  }

  @Get('producto/:productoId/resumen')
  async getResumenStock(@Param('productoId', ParseIntPipe) productoId: number) {
    return await this.inventarioService.getResumenStock(productoId);
  }

  @Post()
  async registrarMovimiento(
    @Body() createMovimientoDto: CreateMovimientoDto,
  ): Promise<Movimiento> {
    return await this.inventarioService.registrarMovimiento(
      createMovimientoDto,
    );
  }
}
