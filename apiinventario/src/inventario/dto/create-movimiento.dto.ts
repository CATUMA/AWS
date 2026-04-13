import {
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsIn,
  Min,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateMovimientoDto {
  @IsInt({ message: 'El productoId debe ser un número entero' })
  @IsPositive({ message: 'El productoId debe ser un número positivo' })
  @IsNotEmpty({ message: 'El productoId es obligatorio' })
  productoId: number;

  @IsString({ message: 'El tipo debe ser una cadena de texto' })
  @IsIn(['entrada', 'salida'], {
    message: 'El tipo debe ser "entrada" o "salida"',
  })
  @IsNotEmpty({ message: 'El tipo es obligatorio' })
  tipo: string;

  @IsInt({ message: 'La cantidad debe ser un número entero' })
  @Min(1, { message: 'La cantidad mínima es 1' })
  @IsNotEmpty({ message: 'La cantidad es obligatoria' })
  cantidad: number;

  @IsInt({ message: 'El stock anterior debe ser un número entero' })
  @Min(0, { message: 'El stock anterior no puede ser negativo' })
  @IsNotEmpty({ message: 'El stock anterior es obligatorio' })
  stockAnterior: number;

  @IsInt({ message: 'El stock resultante debe ser un número entero' })
  @Min(0, { message: 'El stock resultante no puede ser negativo' })
  @IsNotEmpty({ message: 'El stock resultante es obligatorio' })
  stockResultante: number;

  @IsString({ message: 'La descripción debe ser una cadena de texto' })
  @IsOptional()
  descripcion?: string;
}
