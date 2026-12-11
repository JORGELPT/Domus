// Ventana emergente accesible (8.2.14)
import { useEffect, useRef } from "react";
import type { ModalProps } from "../types";

function Modal({ titulo, onCerrar, children }: ModalProps) {
  // Referencia a la caja del modal, para buscar los botones que tiene adentro
  const cajaRef = useRef<HTMLDivElement>(null);
  // Referencia al botón Cerrar, para ponerle el foco al abrir
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Guardo el botón que abrió el modal, para devolverle el foco al cerrar
    const elementoAnterior = document.activeElement as HTMLElement | null;

    // Al abrir: bloquea el scroll del fondo y pone el foco en el botón Cerrar
    document.body.style.overflow = "hidden";
    botonCerrarRef.current?.focus();

    const manejarTeclas = (e: KeyboardEvent) => {
      // Escape cierra el modal
      if (e.key === "Escape") {
        onCerrar();
        return;
      }

      // Tab: el foco se queda dando vueltas dentro del modal y no se va a la página de atrás
      if (e.key === "Tab" && cajaRef.current) {
        const enfocables = cajaRef.current.querySelectorAll<HTMLElement>(
          "button, a[href], input, select, textarea"
        );
        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];

        // Shift + Tab en el primero salta al último; Tab en el último vuelve al primero
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    };
    document.addEventListener("keydown", manejarTeclas);

    // Al cerrar (desmontar): deja todo como estaba y devuelve el foco al botón
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", manejarTeclas);
      elementoAnterior?.focus();
    };
  }, [onCerrar]);

  // Si el clic fue en el fondo oscuro (y no dentro de la caja), cierra
  const clicEnFondo = (e: React.MouseEvent<HTMLDivElement>): void => {
    if (e.target === e.currentTarget) onCerrar();
  };

  return (
    <div className="modal" onClick={clicEnFondo}>
      <div className="modal__caja" ref={cajaRef} role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <h2 id="modal-titulo">{titulo}</h2>
        {children}
        <button className="boton" ref={botonCerrarRef} onClick={onCerrar}>Cerrar</button>
      </div>
    </div>
  );
}

export default Modal;
