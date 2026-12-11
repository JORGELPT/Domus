
export interface Product {
  id: number;
  nombre: string;
  destino: string;
  precio: number;
  ecoScore: number;
  practicas: string[];
}

// Así llega un alojamiento desde la API de NestJS (8.2.19): igual que Product pero sin practicas
// Omit copia Product y le quita el campo que le digo
export type AlojamientoApi = Omit<Product, "practicas">;

// Props del formulario de publicar (8.2.20): avisa al catálogo cuando el servidor creó uno
export interface FormularioAlojamientoProps {
  onCreado: (alojamiento: AlojamientoApi) => void; // Recibe el alojamiento nuevo y no devuelve nada
}

export interface NavbarProps {
  titulo: string;
}

export interface ProductCardProps {
  producto: Product;
}

export interface FooterProps {
  texto: string;
}

export interface SelectorProps {
  productos: Product[];
}

export interface AcordeonProps {
  titulo: string;
  contenido: string;
}

export interface ModalProps {
  titulo: string;
  onCerrar: () => void;
  children: React.ReactNode;
}


export interface FormValues {
  nombre: string;
  cedula: string;
  telefono: string;
  fecha: string;
  huespedes: string;
}


// Así llega una reserva guardada desde la API (CRUD de reservas en Neon)
// Es igual que el formulario, pero con id y los huéspedes ya como número
export interface Reserva extends Omit<FormValues, "huespedes"> {
  id: number;
  huespedes: number;
}

export interface FormErrors {
  nombre?: string;
  cedula?: string;
  telefono?: string;
  fecha?: string;
}
