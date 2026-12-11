// reserva.interface.ts: es el molde de una reserva guardada en la base de datos
export interface Reserva {
  id: number;
  nombre: string;
  cedula: string;
  telefono: string;
  fecha: string; // aaaa-mm-dd
  huespedes: number;
}
