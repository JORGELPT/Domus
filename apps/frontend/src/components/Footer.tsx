// Pie de página (8.2.12)
import type { FooterProps } from "../types";

function Footer({ texto }: FooterProps) {
  return <footer className="pie"><p>{texto}</p></footer>;
}

export default Footer;
