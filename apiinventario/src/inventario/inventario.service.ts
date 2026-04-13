import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Movimiento } from './entities/movimiento.entity';
import { CreateMovimientoDto } from './dto/create-movimiento.dto';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(Movimiento)
    private readonly movimientoRepository: Repository<Movimiento>,
  ) {}

  async registrarMovimiento(
    createMovimientoDto: CreateMovimientoDto,
  ): Promise<Movimiento> {
    if (
      createMovimientoDto.tipo === 'salida' &&
      createMovimientoDto.stockResultante < 0
    ) {
      throw new BadRequestException(
        'El stock resultante no puede ser negativo tras una salida de inventario',
      );
    }

    const nuevoMovimiento = this.movimientoRepository.create(
      createMovimientoDto,
    );
    return await this.movimientoRepository.save(nuevoMovimiento);
  }

  async findAll(): Promise<Movimiento[]> {
    return await this.movimientoRepository.find({
      order: { creadoEn: 'DESC' },
    });
  }

  async findByProducto(productoId: number): Promise<Movimiento[]> {
    const movimientos = await this.movimientoRepository.find({
      where: { productoId },
      order: { creadoEn: 'DESC' },
    });

    if (movimientos.length === 0) {
      throw new NotFoundException(
        `No se encontraron movimientos para el producto con ID ${productoId}`,
      );
    }

    return movimientos;
  }

  async findOne(id: number): Promise<Movimiento> {
    const movimiento = await this.movimientoRepository.findOne({
      where: { id },
    });

    if (!movimiento) {
      throw new NotFoundException(`Movimiento con ID ${id} no encontrado`);
    }

    return movimiento;
  }

  async getResumenStock(productoId: number): Promise<{
    productoId: number;
    totalEntradas: number;
    totalSalidas: number;
    stockActual: number;
  }> {
    const movimientos = await this.movimientoRepository.find({
      where: { productoId },
      order: { creadoEn: 'DESC' },
    });

    if (movimientos.length === 0) {
      return {
        productoId,
        totalEntradas: 0,
        totalSalidas: 0,
        stockActual: 0,
      };
    }

    let totalEntradas = 0;
    let totalSalidas = 0;

    movimientos.forEach((m) => {
      if (m.tipo === 'entrada') totalEntradas += m.cantidad;
      else totalSalidas += m.cantidad;
    });

    // El stock actual es el resultante del movimiento más reciente (DESC order)
    const stockActual = movimientos[0].stockResultante;

    return {
      productoId,
      totalEntradas,
      totalSalidas,
      stockActual,
    };
  }
}
