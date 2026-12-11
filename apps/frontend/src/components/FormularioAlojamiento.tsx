// Formulario para publicar un alojamiento (8.2.20): manda los datos a la API con un POST
// Si el servidor responde 201 Created, avisa al catálogo para que la tarjeta aparezca sin recargar
import { useState } from "react";
import type { AlojamientoApi, FormularioAlojamientoProps } from "../types";

const API_URL = "http://localhost:3000/alojamientos";

// Todos los campos son texto porque así los devuelven los inputs
interface ValoresAlojamiento {
  nombre: string;
  destino: string;
  precio: string;
  ecoScore: string;
}

type ErroresAlojamiento = Partial<Record<keyof ValoresAlojamiento, string>>;

const valoresIniciales: ValoresAlojamiento = { nombre: "", destino: "", precio: "", ecoScore: "" };

// Las mismas reglas que el DTO del servidor, así el usuario ve el error antes de enviar
function validarCampo(nombre: string, valor: string): string {
  if (valor.trim() === "") return "Este campo es obligatorio.";
  if (nombre === "nombre" && (valor.trim().length < 3 || valor.trim().length > 60)) {
    return "Escribe de 3 a 60 letras.";
  }
  if (nombre === "precio" && (!Number.isInteger(Number(valor)) || Number(valor) <= 0)) {
    return "Tiene que ser un número entero mayor que 0.";
  }
  if (nombre === "ecoScore" && (Number(valor) < 0 || Number(valor) > 5)) {
    return "Tiene que estar entre 0 y 5.";
  }
  return "";
}

function FormularioAlojamiento({ onCreado }: FormularioAlojamientoProps) {
  const [valores, setValores] = useState<ValoresAlojamiento>(valoresIniciales);
  const [errores, setErrores] = useState<ErroresAlojamiento>({});
  const [enviando, setEnviando] = useState<boolean>(false);
  const [aviso, setAviso] = useState<string>(""); // Mensaje de que salió bien
  const [errorServidor, setErrorServidor] = useState<string>(""); // Mensaje de que salió mal

  // El botón se bloquea si hay algún error, algún campo vacío o si ya está enviando
  const hayErrores =
    Object.values(errores).some((mensaje) => mensaje) ||
    Object.values(valores).some((valor) => valor === "");

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setValores((anterior) => ({ ...anterior, [name]: value }));
    setErrores((anterior) => ({ ...anterior, [name]: validarCampo(name, value) }));
    setAviso("");
    setErrorServidor("");
  };

  // async: espera la respuesta del servidor sin congelar la página
  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (hayErrores) return;

    setEnviando(true);
    setAviso("");
    setErrorServidor("");

    // Convierto el precio y el ecoScore a número, porque así los pide el DTO
    const cuerpo = {
      nombre: valores.nombre.trim(),
      destino: valores.destino.trim(),
      precio: Number(valores.precio),
      ecoScore: Number(valores.ecoScore),
    };

    try {
      const respuesta = await fetch(API_URL, {
        method: "POST", // POST es para crear
        headers: { "Content-Type": "application/json" }, // Le digo al servidor que mando JSON
        body: JSON.stringify(cuerpo), // Convierte el objeto en texto JSON
      });

      if (respuesta.status === 201) {
        // 201 Created: el servidor lo guardó y me devuelve el alojamiento con su id
        const creado: AlojamientoApi = await respuesta.json();
        onCreado(creado); // Aviso al catálogo para que lo agregue
        setAviso(`✓ ${creado.nombre} se publicó (201 Created).`);
        setValores(valoresIniciales);
        setErrores({});
      } else {
        // 400 Bad Request: el DTO del servidor rechazó los datos y manda los mensajes
        const detalle: { message?: string | string[] } = await respuesta.json();
        const mensajes = Array.isArray(detalle.message) ? detalle.message.join(" · ") : detalle.message;
        setErrorServidor(`El servidor respondió ${respuesta.status}: ${mensajes ?? "datos no válidos"}`);
      }
    } catch {
      // Si NestJS está apagado, fetch falla y llega aquí
      setErrorServidor("No se pudo conectar con el servidor. ¿Está encendido NestJS en el puerto 3000?");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form className="formulario formulario--publicar" onSubmit={manejarEnvio} noValidate>
      <h3>Publica tu alojamiento</h3>

      <label className="formulario__etiqueta" htmlFor="pub-nombre">Nombre del alojamiento</label>
      <input className="formulario__campo" id="pub-nombre" name="nombre" placeholder="Villa Solar Cabarete"
        aria-invalid={Boolean(errores.nombre)} aria-describedby="error-pub-nombre"
        value={valores.nombre} onChange={manejarCambio} />
      {errores.nombre && <small className="formulario__error" id="error-pub-nombre" role="alert">{errores.nombre}</small>}

      <label className="formulario__etiqueta" htmlFor="pub-destino">Destino</label>
      <input className="formulario__campo" id="pub-destino" name="destino" placeholder="Puerto Plata"
        aria-invalid={Boolean(errores.destino)} aria-describedby="error-pub-destino"
        value={valores.destino} onChange={manejarCambio} />
      {errores.destino && <small className="formulario__error" id="error-pub-destino" role="alert">{errores.destino}</small>}

      <label className="formulario__etiqueta" htmlFor="pub-precio">Precio por noche (RD$)</label>
      <input className="formulario__campo" id="pub-precio" name="precio" type="number" min="1" step="1"
        placeholder="4500"
        aria-invalid={Boolean(errores.precio)} aria-describedby="error-pub-precio"
        value={valores.precio} onChange={manejarCambio} />
      {errores.precio && <small className="formulario__error" id="error-pub-precio" role="alert">{errores.precio}</small>}

      <label className="formulario__etiqueta" htmlFor="pub-eco">Eco-Score (0 a 5)</label>
      <input className="formulario__campo" id="pub-eco" name="ecoScore" type="number" min="0" max="5" step="0.1"
        placeholder="4.7"
        aria-invalid={Boolean(errores.ecoScore)} aria-describedby="error-pub-eco"
        value={valores.ecoScore} onChange={manejarCambio} />
      {errores.ecoScore && <small className="formulario__error" id="error-pub-eco" role="alert">{errores.ecoScore}</small>}

      <button className="boton" type="submit" disabled={hayErrores || enviando}>
        {enviando ? "Publicando…" : "Publicar"}
      </button>

      {aviso && <p className="formulario__aviso" role="status">{aviso}</p>}
      {errorServidor && <p className="formulario__error" role="alert">{errorServidor}</p>}
    </form>
  );
}

export default FormularioAlojamiento;
