import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('movimientos')
export class Movimiento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'producto_id' })
  productoId: number;

  @Column()
  tipo: string; // 'entrada' | 'salida'

  @Column('int')
  cantidad: number;

  @Column({ name: 'stock_anterior', type: 'int' })
  stockAnterior: number;

  @Column({ name: 'stock_resultante', type: 'int' })
  stockResultante: number;

  @Column({ nullable: true })
  descripcion: string;

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn: Date;
}
