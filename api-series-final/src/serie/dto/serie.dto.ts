import {
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsString,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CategoriaDto {
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  @IsNotEmpty()
  imagen: string;
}

export class PuntuacionDto {
  @IsEmail()
  email: string;

  @IsInt()
  @Min(1)
  @Max(10)
  puntuacion: number;
}

export class SerieDto {
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  imagenes: string[];

  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CategoriaDto)
  categorias: CategoriaDto[];

  @IsInt()
  @Min(1)
  numeroCapitulos: number;

  @IsDateString()
  @IsNotEmpty()
  fechaEmision: string;

  @IsString()
  @IsNotEmpty()
  sinopsis: string;
}
