// Catálogo que pide los alojamientos a la API de NestJS (8.2.19)
// Usa fetch dentro de useEffect y tiene un buscador que filtra mientras escribo
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import FormularioAlojamiento from "./FormularioAlojamiento";
import type { AlojamientoApi, Product } from "../types";

// Dirección de la API de la práctica 18
const API_URL = "http://localhost:3000/alojamientos";

// Quita espacios, mayúsculas y tildes, así "  SAMANA" encuentra "Samaná"
function normalizar(texto: string): string {
  return texto
    .trim() // Quita los espacios del inicio y del final
    .toLowerCase() // Pasa todo a minúscula
    .normalize("NFD") // Separa la letra de su tilde (á pasa a a + ´)
    .replace(/[̀-ͯ]/g, ""); // Borra las tildes que quedaron sueltas
}

function CatalogoApi() {
  const [alojamientos, setAlojamientos] = useState<Product[]>([]); // Lo que llega de la API
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [busqueda, setBusqueda] = useState<string>("");
  const [intento, setIntento] = useState<number>(0); // Al cambiarlo, el useEffect vuelve a pedir los datos

  // useEffect con [intento]: pide los datos al cargar la página y cada vez que presiono Reintentar
  useEffect(() => {
    // AbortController sirve para cancelar la petición si el componente se quita de la página
    const controlador = new AbortController();

    // async: puede esperar con await sin congelar la página
    const cargar = async (): Promise<void> => {
      setCargando(true);
      setError("");
      try {
        const respuesta = await fetch(API_URL, { signal: controlador.signal });
        // ok es false si el servidor respondió con error (404, 500...)
        if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);

        const datos: AlojamientoApi[] = await respuesta.json(); // Convierte el JSON en objetos
        // La API no trae prácticas, así que le pongo una lista vacía para que encaje con Product
        setAlojamientos(datos.map((a) => ({ ...a, practicas: [] })));
      } catch (err) {
        if (controlador.signal.aborted) return; // La cancelé yo, no es un error
        // Si NestJS está apagado, fetch falla y llega aquí: la página sigue funcionando
        setError(err instanceof Error ? err.message : "Error desconocido");
      } finally {
        if (!controlador.signal.aborted) setCargando(false); // finally corre siempre, salga bien o mal
      }
    };

    cargar();
    return () => controlador.abort(); // Limpieza: cancela la petición si me voy
  }, [intento]);

  // 8.2.20: cuando el formulario crea uno, lo agrego a la lista sin volver a pedir todo a la API
  // ...anterior copia los que ya había y al final pongo el nuevo (con prácticas vacías, como los demás)
  const agregar = (nuevo: AlojamientoApi): void => {
    setAlojamientos((anterior) => [...anterior, { ...nuevo, practicas: [] }]);
  };

  // filter se queda solo con los que tienen el texto en el nombre o en el destino
  const texto = normalizar(busqueda);
  const visibles = alojamientos.filter(
    (a) => normalizar(a.nombre).includes(texto) || normalizar(a.destino).includes(texto)
  );

  return (
    <>
      <label className="formulario__etiqueta" htmlFor="buscar">Buscar por nombre o destino</label>
      <input className="formulario__campo buscador" id="buscar" type="search"
        placeholder="Ej.: samana" value={busqueda}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBusqueda(e.target.value)} />

      {/* Tres estados: cargando, error o los datos */}
      {cargando && <p role="status">Cargando alojamientos…</p>}

      {error && (
        <div className="mensaje-error" role="alert">
          <p>No se pudo conectar con el servidor ({error}). ¿Está encendido NestJS en el puerto 3000?</p>
          <button className="boton" onClick={() => setIntento((n) => n + 1)}>Reintentar</button>
        </div>
      )}

      {!cargando && !error && (
        <>
          {/* aria-live: el lector de pantalla avisa cuántos quedan cuando cambia la búsqueda */}
          <p aria-live="polite">{visibles.length} de {alojamientos.length} alojamientos</p>
          {visibles.length === 0 ? (
            <p>No hay alojamientos que coincidan con “{busqueda}”.</p>
          ) : (
            <div className="tarjetas">
              {visibles.map((a) => (
                <ProductCard key={a.id} producto={a} />
              ))}
            </div>
          )}

          {/* El formulario solo sale si la API respondió, porque sin servidor no se puede publicar */}
          <FormularioAlojamiento onCreado={agregar} />
        </>
      )}
    </>
  );
}

export default CatalogoApi;
