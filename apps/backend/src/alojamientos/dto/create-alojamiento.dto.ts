// create-alojamiento.dto.ts: DTO quiere decir Data Transfer Object
// Es el molde de lo que el cliente puede mandar cuando crea un alojamiento con POST
// Cada decorador de class-validator es una regla; si no se cumple, Nest responde 400 Bad Request solo
import { IsInt, IsNotEmpty, IsNumber, IsPositive, IsString, Length, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer'; // Para quitar los espacios de los lados antes de validar

export class CreateAlojamientoDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'El nombre tiene que ser texto' })
  @Length(3, 60, { message: 'El nombre debe tener de 3 a 60 letras' })
  readonly nombre: string; // readonly: no se puede cambiar después de recibirlo

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'El destino tiene que ser texto' })
  @IsNotEmpty({ message: 'El destino es obligatorio' })
  readonly destino: string;

  @IsInt({ message: 'El precio tiene que ser un número entero' })
  @IsPositive({ message: 'El precio tiene que ser mayor que 0' })
  readonly precio: number;

  @IsNumber({}, { message: 'El ecoScore tiene que ser un número' })
  @Min(0, { message: 'El ecoScore mínimo es 0' })
  @Max(5, { message: 'El ecoScore máximo es 5' })
  readonly ecoScore: number;
}
