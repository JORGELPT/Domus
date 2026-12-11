// Barra superior: logo SVG en línea (8.2.9) y menú con anclas internas (8.2.2)
import type { NavbarProps } from "../types";

function Navbar({ titulo }: NavbarProps) {
  return (
    <header className="navbar">
      <a className="navbar__marca" href="#inicio">
        {/* SVG en línea: sus colores se cambian desde CSS con las clases logo__... */}
        <svg className="logo" viewBox="0 0 64 64" aria-hidden="true">
          <path className="logo__casa" d="M8 30 L32 10 L56 30 L56 56 L8 56 Z" />
          <path className="logo__hoja" d="M32 50 C20 44 20 30 32 22 C44 30 44 44 32 50 Z" />
          <path className="logo__tallo" d="M32 50 L32 28" />
        </svg>
        {titulo}
      </a>

      {/* Menú anidado: "Alojamientos" tiene un submenú con "Tarifas" */}
      <nav aria-label="Principal">
        <ul className="navbar__lista">
          <li className="navbar__item">
            <a className="navbar__enlace" href="#alojamientos">Alojamientos</a>
            <ul className="navbar__submenu">
              <li><a className="navbar__enlace" href="#tarifas">Tarifas</a></li>
            </ul>
          </li>
          <li><a className="navbar__enlace" href="#preguntas">Preguntas</a></li>
          <li><a className="navbar__enlace" href="#reserva">Reservar</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
