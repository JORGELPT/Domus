// Hero con video de fondo (8.2.7), botones de pausa/sonido y clic sonoro (8.2.8)
import { useRef, useState } from "react";

function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const clic = useRef<HTMLAudioElement>(null);
  const [pausado, setPausado] = useState<boolean>(false);
  const [silenciado, setSilenciado] = useState<boolean>(true);

  // Sonido corto de confirmación con volumen bajo para no molestar
  const sonarClic = () => {
    if (!clic.current) return;
    clic.current.volume = 0.2;
    clic.current.currentTime = 0;
    clic.current.play().catch(() => {});
  };

  const alternarPausa = () => {
    sonarClic();
    if (!video.current) return;
    if (pausado) video.current.play().catch(() => {});
    else video.current.pause();
    setPausado((anterior) => !anterior);
  };

  const alternarSonido = () => {
    sonarClic();
    setSilenciado((anterior) => !anterior);
  };

  return (
    <section className="hero" id="inicio">
      {/* poster: imagen ligera que se ve mientras carga el video o si no carga */}
      <video ref={video} className="hero__video" autoPlay muted={silenciado} loop playsInline
        poster="/media/hero-poster.svg" aria-hidden="true">
        <source src="/media/hero.webm" type="video/webm" />
        <source src="/media/hero.mp4" type="video/mp4" />
      </video>
      {/* Capa oscura encima del video para que el texto se lea bien */}
      <div className="hero__capa"></div>

      <div className="hero__contenido">
        <h1 className="hero__titulo">DOMUS</h1>
        <p className="hero__lema">Tu refugio en la tierra</p>
        <a className="boton" href="#alojamientos" onClick={sonarClic}>Explorar alojamientos</a>
      </div>

      <div className="hero__controles">
        <button className="hero__boton" aria-pressed={pausado} onClick={alternarPausa}>
          {pausado ? "Reanudar video" : "Pausar video"}
        </button>
        <button className="hero__boton" aria-pressed={!silenciado} onClick={alternarSonido}>
          {silenciado ? "Activar sonido" : "Silenciar"}
        </button>
      </div>

      <audio ref={clic} src="/media/clic.wav" preload="auto" />
    </section>
  );
}

export default Hero;
