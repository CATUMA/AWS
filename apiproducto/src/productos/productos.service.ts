import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(
    @InjectRepository(Producto)
    private readonly productoRepository: Repository<Producto>,
  ) {}

  async findAll(): Promise<Producto[]> {
    return await this.productoRepository.find({
      where: { activo: true },
    });
  }

  async findOne(id: number): Promise<Producto> {
    const producto = await this.productoRepository.findOne({
      where: { id, activo: true },
    });

    if (!producto) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return producto;
  }

  async create(createProductoDto: CreateProductoDto): Promise<Producto> {
    const nuevoProducto = this.productoRepository.create(createProductoDto);
    return await this.productoRepository.save(nuevoProducto);
  }

  async update(
    id: number,
    updateProductoDto: UpdateProductoDto,
  ): Promise<Producto> {
    const producto = await this.findOne(id);

    const productoActualizado = Object.assign(producto, updateProductoDto);
    return await this.productoRepository.save(productoActualizado);
  }

  async remove(id: number): Promise<Producto> {
    const producto = await this.findOne(id);

    producto.activo = false;
    return await this.productoRepository.save(producto);
  }

  async updateStock(id: number, cantidad: number): Promise<Producto> {
    const producto = await this.findOne(id);

    const nuevoStock = Number(producto.stock) + Number(cantidad);

    if (nuevoStock < 0) {
      throw new BadRequestException(
        `Stock insuficiente. El stock resultante no puede ser menor a 0 (Actual: ${producto.stock}, Solicitado: ${cantidad})`,
      );
    }

    producto.stock = nuevoStock;
    return await this.productoRepository.save(producto);
  }
}
