// alojamiento.interface.ts: es el molde de un alojamiento guardado en el servidor
export interface Alojamiento {
  id: number;
  nombre: string;
  destino: string;
  precio: number; // RD$ por noche
  ecoScore: number; // De 0 a 5
}
