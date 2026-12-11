// Contador de huéspedes con useState tipado (8.2.13)
import { useState } from "react";

function Contador() {
  const [huespedes, setHuespedes] = useState<number>(2);
  const [visible, setVisible] = useState<boolean>(true);

  const cambiar = (e: React.MouseEvent<HTMLButtonElement>) => {
    const paso = Number(e.currentTarget.value);
    setHuespedes((anterior) => Math.min(8, Math.max(1, anterior + paso)));
  };

  return (
    <section className="contador">
      <button className="boton boton--borde" onClick={() => setVisible((anterior) => !anterior)}>
        {visible ? "Ocultar" : "Mostrar"}
      </button>
      {visible && (
        <div className="contador__fila">
          <button className="boton boton--redondo" value={-1} onClick={cambiar}>-</button>
          <span className="contador__valor">{huespedes}</span>
          <button className="boton boton--redondo" value={1} onClick={cambiar}>+</button>
        </div>
      )}
    </section>
  );
}

export default Contador;
