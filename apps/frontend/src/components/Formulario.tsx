// Formulario de reserva controlado: cada input muestra lo que hay en el estado (value)
// y cada tecla actualiza el estado (onChange). Valida mientras escribo y bloquea el botón si hay errores.
// Se abre en una ventana modal nativa <dialog>, como en las diapositivas.
// Las reservas se guardan en la base de datos de Neon con la API de NestJS (CRUD):
// crear (POST), ver la lista (GET), editar (PUT) y borrar (DELETE)
import { useEffect, useRef, useState } from "react";
import type { FormErrors, FormValues, Reserva } from "../types";

// Es la ruta de reservas en la API de NestJS
const URL_RESERVAS = "http://localhost:3000/reservas";

const valoresIniciales: FormValues = {
  nombre: "",
  cedula: "",
  telefono: "",
  fecha: "",
  huespedes: "2",
};

// Fecha de hoy en formato aaaa-mm-dd, que es el que usa el input de tipo date
// toISOString usa la hora de Londres, por eso le resto la diferencia de horas de aquí
const ahora = new Date();
const hoy = new Date(ahora.getTime() - ahora.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

// Revisa un campo y devuelve su mensaje de error, o "" si está bien
function validarCampo(nombre: string, valor: string): string {
  if (nombre === "huespedes") return "";
  if (valor.trim() === "") return "Este campo es obligatorio.";

  if (nombre === "nombre" && valor.trim().length < 3) {
    return "Escribe al menos 3 letras.";
  }
  if (nombre === "cedula" && !/^\d{3}-\d{7}-\d$/.test(valor)) {
    return "Usa el formato 000-0000000-0.";
  }
  if (nombre === "telefono" && !/^(809|829|849)-\d{3}-\d{4}$/.test(valor)) {
    return "Usa el formato 809-000-0000 (también 829 u 849).";
  }
  // Las fechas en texto aaaa-mm-dd se pueden comparar con < porque van de año a día
  if (nombre === "fecha" && valor < hoy) {
    return "Elige una fecha de hoy en adelante.";
  }
  return "";
}

function Formulario() {
  const [valores, setValores] = useState<FormValues>(valoresIniciales);
  const [errores, setErrores] = useState<FormErrors>({});
  // Referencia al <dialog>: da acceso a showModal() y close()
  const modalRef = useRef<HTMLDialogElement>(null);

  const [reservas, setReservas] = useState<Reserva[]>([]); // Las reservas que vienen de la base de datos
  const [cargando, setCargando] = useState<boolean>(true);
  const [errorLista, setErrorLista] = useState<string>(""); // Error al traer o borrar
  const [errorEnvio, setErrorEnvio] = useState<string>(""); // Error al guardar (se ve dentro del modal)
  const [enviando, setEnviando] = useState<boolean>(false);
  // Si es null estoy creando una reserva nueva; si tiene un número, estoy editando esa
  const [editandoId, setEditandoId] = useState<number | null>(null);

  // READ: al cargar la página traigo las reservas guardadas
  useEffect(() => {
    const controlador = new AbortController(); // Para cancelar la petición si el componente se quita

    const traerReservas = async (): Promise<void> => {
      try {
        const respuesta = await fetch(URL_RESERVAS, { signal: controlador.signal });
        if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
        const datos: Reserva[] = await respuesta.json();
        setReservas(datos);
        setErrorLista("");
      } catch (error) {
        if (controlador.signal.aborted) return;
        console.error(error);
        setErrorLista("No se pudieron cargar las reservas. Revisa que la API esté encendida.");
      } finally {
        if (!controlador.signal.aborted) setCargando(false);
      }
    };

    traerReservas();
    return () => controlador.abort();
  }, []);

  // El botón se bloquea si hay algún error o algún campo sigue vacío
  const hayErrores =
    Object.values(errores).some((mensaje) => mensaje) ||
    Object.values(valores).some((valor) => valor === "");

  // Un solo manejador para todos los inputs gracias a e.target.name
  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setValores((anterior) => ({ ...anterior, [name]: value }));
    // Valida el campo en cada tecla para dar el aviso al momento
    setErrores((anterior) => ({ ...anterior, [name]: validarCampo(name, value) }));
  };

  // Abre el modal vacío para hacer una reserva nueva
  const abrirNueva = (): void => {
    setValores(valoresIniciales);
    setErrores({});
    setErrorEnvio("");
    setEditandoId(null);
    modalRef.current?.showModal();
  };

  // Abre el modal con los datos de una reserva para cambiarlos
  const abrirEditar = (reserva: Reserva): void => {
    const { id, huespedes, ...resto } = reserva;
    setValores({ ...resto, huespedes: String(huespedes) }); // El input range trabaja con texto
    setErrores({});
    setErrorEnvio("");
    setEditandoId(id);
    modalRef.current?.showModal();
  };

  // CREATE o UPDATE: si estoy editando uso PUT, si no uso POST
  // Tras un envío correcto se vacían los campos y los errores y se cierra el modal
  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (hayErrores) return;

    setEnviando(true);
    setErrorEnvio("");
    try {
      const respuesta = await fetch(editandoId === null ? URL_RESERVAS : `${URL_RESERVAS}/${editandoId}`, {
        method: editandoId === null ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        // La API espera los huéspedes como número
        body: JSON.stringify({ ...valores, huespedes: Number(valores.huespedes) }),
      });
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        // Si NestJS rechaza los datos, manda los mensajes en "message"
        const mensajes: string[] = Array.isArray(datos.message) ? datos.message : [datos.message];
        setErrorEnvio(mensajes.join(". "));
        return;
      }

      const guardada: Reserva = datos;
      // Si era nueva la pongo arriba; si la edité, reemplazo la vieja
      setReservas((anteriores) =>
        editandoId === null
          ? [guardada, ...anteriores]
          : anteriores.map((r) => (r.id === guardada.id ? guardada : r)),
      );
      setValores(valoresIniciales);
      setErrores({});
      setEditandoId(null);
      modalRef.current?.close();
    } catch (error) {
      console.error(error);
      setErrorEnvio("No se pudo conectar con el servidor. Tus datos siguen aquí, intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  // DELETE: borra una reserva después de preguntar
  const eliminar = async (reserva: Reserva): Promise<void> => {
    if (!window.confirm(`¿Borrar la reserva de ${reserva.nombre}?`)) return;
    try {
      const respuesta = await fetch(`${URL_RESERVAS}/${reserva.id}`, { method: "DELETE" });
      if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
      setReservas((anteriores) => anteriores.filter((r) => r.id !== reserva.id));
      setErrorLista("");
    } catch (error) {
      console.error(error);
      setErrorLista("No se pudo borrar la reserva. Intenta de nuevo.");
    }
  };

  return (
    <>
      <h2>Reserva</h2>
      <button className="boton" onClick={abrirNueva}>
        Reservar estadía
      </button>

      {/* Lista de reservas guardadas en la base de datos */}
      <h3 className="reservas__titulo">Reservas guardadas</h3>
      {cargando && <p>Cargando reservas...</p>}
      {errorLista && <p className="mensaje-error" role="alert">{errorLista}</p>}
      {!cargando && !errorLista && reservas.length === 0 && <p>Todavía no hay reservas.</p>}
      {reservas.length > 0 && (
        <ul className="reservas">
          {reservas.map((reserva) => (
            <li className="reservas__item" key={reserva.id}>
              <div>
                <strong>{reserva.nombre}</strong>
                <p className="reservas__datos">
                  Llega el {reserva.fecha} · {reserva.huespedes} huésped{reserva.huespedes === 1 ? "" : "es"} · {reserva.telefono}
                </p>
              </div>
              <div className="reservas__botones">
                <button className="boton boton--borde" type="button" onClick={() => abrirEditar(reserva)}
                  aria-label={`Editar la reserva de ${reserva.nombre}`}>
                  Editar
                </button>
                <button className="boton boton--borde" type="button" onClick={() => eliminar(reserva)}
                  aria-label={`Borrar la reserva de ${reserva.nombre}`}>
                  Borrar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* El <dialog> bloquea el fondo, guarda el foco dentro y se cierra con Escape */}
      <dialog className="dialogo" ref={modalRef} aria-labelledby="titulo-reserva">
        <form className="formulario" onSubmit={manejarEnvio}>
          <h2 id="titulo-reserva">{editandoId === null ? "Reserva tu estadía" : "Editar reserva"}</h2>

          <label className="formulario__etiqueta" htmlFor="nombre">Nombre completo</label>
          <input className="formulario__campo" id="nombre" name="nombre" required
            placeholder="Ana Pérez" title="Escribe tu nombre completo"
            aria-invalid={Boolean(errores.nombre)} aria-describedby="error-nombre"
            value={valores.nombre} onChange={manejarCambio} />
          {errores.nombre && <small className="formulario__error" id="error-nombre" role="alert">{errores.nombre}</small>}

          {/* pattern: 3 números, guion, 7 números, guion, 1 número */}
          <label className="formulario__etiqueta" htmlFor="cedula">Cédula</label>
          <input className="formulario__campo" id="cedula" name="cedula" required
            pattern="\d{3}-\d{7}-\d" placeholder="000-0000000-0"
            title="Formato: 000-0000000-0" aria-describedby="ayuda-cedula error-cedula"
            aria-invalid={Boolean(errores.cedula)}
            value={valores.cedula} onChange={manejarCambio} />
          <small className="formulario__ayuda" id="ayuda-cedula">Con guiones, como aparece en tu cédula.</small>
          {errores.cedula && <small className="formulario__error" id="error-cedula" role="alert">{errores.cedula}</small>}

          {/* pattern: empieza por 809, 829 u 849, luego 3 y 4 números con guiones */}
          <label className="formulario__etiqueta" htmlFor="telefono">Teléfono</label>
          <input className="formulario__campo" id="telefono" name="telefono" type="tel" required
            pattern="(809|829|849)-\d{3}-\d{4}" placeholder="809-000-0000"
            title="Formato: 809-000-0000 (también 829 u 849)" aria-describedby="ayuda-telefono error-telefono"
            aria-invalid={Boolean(errores.telefono)}
            value={valores.telefono} onChange={manejarCambio} />
          <small className="formulario__ayuda" id="ayuda-telefono">Número dominicano con guiones.</small>
          {errores.telefono && <small className="formulario__error" id="error-telefono" role="alert">{errores.telefono}</small>}

          <label className="formulario__etiqueta" htmlFor="fecha">Fecha de llegada</label>
          {/* min: en el calendario salen bloqueados los días antes de hoy */}
          <input className="formulario__campo" id="fecha" name="fecha" type="date" required
            min={hoy} title="Día en que llegas al alojamiento"
            aria-invalid={Boolean(errores.fecha)} aria-describedby="error-fecha"
            value={valores.fecha} onChange={manejarCambio} />
          {errores.fecha && <small className="formulario__error" id="error-fecha" role="alert">{errores.fecha}</small>}

          <label className="formulario__etiqueta" htmlFor="huespedes">Huéspedes: {valores.huespedes}</label>
          <input className="formulario__campo formulario__campo--barra" id="huespedes" name="huespedes"
            type="range" min="1" max="8" title="De 1 a 8 huéspedes"
            value={valores.huespedes} onChange={manejarCambio} />

          {errorEnvio && <p className="mensaje-error" role="alert">{errorEnvio}</p>}

          <div className="formulario__botones">
            <button className="boton boton--borde" type="button" onClick={() => modalRef.current?.close()}>
              Cancelar
            </button>
            <button className="boton" type="submit" disabled={hayErrores || enviando}>
              {enviando ? "Guardando..." : editandoId === null ? "Enviar" : "Guardar cambios"}
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}

export default Formulario;
