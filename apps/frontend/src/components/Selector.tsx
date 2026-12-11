// Selector de cabaña y de moneda con useState tipado (8.2.13)
import { useState } from "react";
import type { SelectorProps } from "../types";

const pesosPorDolar: number = 60; // cambio aproximado

function Selector({ productos }: SelectorProps) {
  const [idElegido, setIdElegido] = useState<number>(productos[0].id);
  const [moneda, setMoneda] = useState<string>("RD$");

  // Guarda la cabaña elegida en la lista (el value llega como texto)
  const elegirCabana = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setIdElegido(Number(e.target.value));
  };

  // Cada botón guarda su moneda en value; al pulsarlo pasa a ser la elegida
  const elegirMoneda = (e: React.MouseEvent<HTMLButtonElement>): void => {
    setMoneda(e.currentTarget.value);
  };

  // Busca la cabaña elegida y calcula su precio según la moneda
  const cabana = productos.find((producto) => producto.id === idElegido) ?? productos[0];
  const precio = moneda === "RD$" ? cabana.precio : Math.round(cabana.precio / pesosPorDolar);

  return (
    <div className="selector">
      <label className="formulario__etiqueta" htmlFor="cabana">Cabaña</label>
      <select className="formulario__campo" id="cabana" value={idElegido} onChange={elegirCabana}>
        {productos.map((producto) => (
          <option key={producto.id} value={producto.id}>{producto.nombre}</option>
        ))}
      </select>

      <div className="selector__opciones" role="group" aria-label="Moneda">
        <button className="boton boton--borde" value="RD$"
          aria-pressed={moneda === "RD$"} onClick={elegirMoneda}>RD$</button>
        <button className="boton boton--borde" value="US$"
          aria-pressed={moneda === "US$"} onClick={elegirMoneda}>US$</button>
      </div>
      <p>{cabana.nombre}: {moneda} {precio.toLocaleString("es-DO")} por noche</p>
    </div>
  );
}

export default Selector;
