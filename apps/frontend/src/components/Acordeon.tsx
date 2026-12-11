// Pregunta que se abre y se cierra (8.2.14): ternario para el signo y && para el texto
import { useState } from "react";
import type { AcordeonProps } from "../types";

function Acordeon({ titulo, contenido }: AcordeonProps) {
  const [abierto, setAbierto] = useState<boolean>(false);

  return (
    <div className="acordeon">
      <button className="acordeon__boton" aria-expanded={abierto} onClick={() => setAbierto((anterior) => !anterior)}>
        {titulo} <span>{abierto ? "−" : "+"}</span>
      </button>
      {abierto && <p className="acordeon__contenido">{contenido}</p>}
    </div>
  );
}

export default Acordeon;
