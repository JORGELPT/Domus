// Tarjeta de un alojamiento (8.2.12): recibe el producto por props tipadas
import type { ProductCardProps } from "../types";

function ProductCard({ producto }: ProductCardProps) {
  return (
    <article className="tarjeta">
      <span className="tarjeta__sello">Eco {producto.ecoScore}</span>
      <p className="tarjeta__destino">{producto.destino}, República Dominicana</p>
      <h3 className="tarjeta__titulo">{producto.nombre}</h3>
      <p className="tarjeta__precio"><strong>RD$ {producto.precio.toLocaleString("es-DO")}</strong> por noche</p>
      {/* Solo dibuja la lista si el alojamiento trae prácticas (los de la API no las traen) */}
      {producto.practicas.length > 0 && (
        <ul className="tarjeta__practicas">
          {producto.practicas.map((practica) => (
            <li key={practica}>{practica}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

export default ProductCard;
