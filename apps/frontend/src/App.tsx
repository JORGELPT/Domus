// Página principal de DOMUS: junta todos los componentes
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CatalogoApi from "./components/CatalogoApi";
import Tarifas from "./components/Tarifas";
import Footer from "./components/Footer";
import Contador from "./components/Contador";
import Selector from "./components/Selector";
import Acordeon from "./components/Acordeon";
import Modal from "./components/Modal";
import Formulario from "./components/Formulario";
import { useCallback, useState } from "react";
import type { Product } from "./types";
import "./App.css";

// Datos fijos (8.2.12): ahora solo los usa el Selector; el catálogo los pide a la API
const productos: Product[] = [
  {
    id: 1,
    nombre: "Cabaña Eco-Jarabacoa",
    destino: "Jarabacoa",
    precio: 3500,
    ecoScore: 4.8,
    practicas: ["Energía solar", "Compostaje"],
  },
  {
    id: 2,
    nombre: "Refugio del Río",
    destino: "Jarabacoa",
    precio: 2800,
    ecoScore: 4.5,
    practicas: ["Agua de lluvia"],
  },
  {
    id: 3,
    nombre: "Ecolodge Las Terrenas",
    destino: "Samaná",
    precio: 4000,
    ecoScore: 4.6,
    practicas: ["Cero plástico", "Agua de lluvia"],
  },
  {
    id: 4,
    nombre: "Casa de Montaña Valle Nuevo",
    destino: "Constanza",
    precio: 3200,
    ecoScore: 4.9,
    practicas: ["Huerto propio", "Materiales locales"],
  },
];

function App() {
  const [modalAbierto, setModalAbierto] = useState<boolean>(false);
  // useCallback: guarda siempre la misma función, así el useEffect del Modal no se repite sin razón
  const cerrarModal = useCallback(() => setModalAbierto(false), []);

  return (
    <>
      <Navbar titulo="DOMUS" />
      <Hero />

      {/* La grilla del main acomoda las secciones según el ancho (grid-template-areas) */}
      <main className="contenido">
        <section className="seccion seccion--alojamientos" id="alojamientos">
          <h2>Alojamientos</h2>
          {/* 8.2.19: los alojamientos ya no son fijos, llegan de la API de NestJS */}
          <CatalogoApi />
        </section>

        <section className="seccion seccion--tarifas" id="tarifas">
          <h2>Tarifas</h2>
          <Tarifas />
        </section>

        <section className="seccion seccion--huespedes">
          <h2>Huéspedes</h2>
          <Contador />
          <Selector productos={productos} />
        </section>

        <section className="seccion seccion--detalles">
          <h2>Cabaña Eco-Jarabacoa</h2>
          <button className="boton" onClick={() => setModalAbierto(true)}>Ver detalles</button>
        </section>

        {/* El modal solo existe mientras modalAbierto es true */}
        {modalAbierto && (
          <Modal titulo="Detalles de la estadía" onCerrar={cerrarModal}>
            <p>Energía solar, compostaje y vista al río Yaque del Norte.</p>
            <p>RD$ 3,500 por noche · Eco-Score 4.8</p>
          </Modal>
        )}

        <section className="seccion seccion--preguntas" id="preguntas">
          <h2>Preguntas frecuentes</h2>
          <Acordeon titulo="¿Qué es el Eco-Score?" contenido="Una nota de 0 a 5 que mide qué tan ecológico es un alojamiento." />
          <Acordeon titulo="¿Cómo gano Eco-puntos?" contenido="Cada reserva completada te da puntos que cambias por descuentos." />
          <Acordeon titulo="¿Puedo cancelar?" contenido="Sí, gratis hasta 48 horas antes de la llegada." />
        </section>

        <section className="seccion seccion--reserva" id="reserva">
          <Formulario />
        </section>
      </main>

      <Footer texto="2026 DOMUS - Santo Domingo" />
    </>
  );
}

export default App;
