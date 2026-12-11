// create-reserva.dto.ts: es el molde de lo que manda el formulario "Reserva tu estadía"
// Uso las mismas reglas que valida React, así el servidor también se protege si alguien manda datos sin el formulario
import { IsDateString, IsInt, IsString, Length, Matches, Max, Min } from 'class-validator';
import { Transform } from 'class-transformer'; // Para quitar los espacios de los lados antes de validar

export class CreateReservaDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'El nombre tiene que ser texto' })
  @Length(3, 80, { message: 'El nombre debe tener de 3 a 80 letras' })
  readonly nombre: string;

  // 3 números, guion, 7 números, guion, 1 número
  @Matches(/^\d{3}-\d{7}-\d$/, { message: 'La cédula debe tener el formato 000-0000000-0' })
  readonly cedula: string;

  // Empieza por 809, 829 u 849
  @Matches(/^(809|829|849)-\d{3}-\d{4}$/, { message: 'El teléfono debe tener el formato 809-000-0000' })
  readonly telefono: string;

  // Fecha en texto aaaa-mm-dd, como la manda el input de tipo date
  @IsDateString({ strict: true }, { message: 'La fecha debe tener el formato aaaa-mm-dd' })
  readonly fecha: string;

  @IsInt({ message: 'Los huéspedes tienen que ser un número entero' })
  @Min(1, { message: 'Mínimo 1 huésped' })
  @Max(8, { message: 'Máximo 8 huéspedes' })
  readonly huespedes: number;
}
