// Tabla de tarifas (8.2.2): thead, tbody, tfoot y celdas combinadas
function Tarifas() {
  return (
    <div className="tabla">
      <table>
        <caption>Precio por noche en RD$</caption>
        <thead>
          <tr>
            <th scope="col">Destino</th>
            <th scope="col">Alojamiento</th>
            <th scope="col">Temporada baja</th>
            <th scope="col">Temporada alta</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {/* rowSpan: Jarabacoa ocupa dos filas porque tiene dos alojamientos */}
            <th scope="row" rowSpan={2}>Jarabacoa</th>
            <td>Cabaña Eco-Jarabacoa</td>
            <td>3,500</td>
            <td>4,200</td>
          </tr>
          <tr>
            <td>Refugio del Río</td>
            <td>2,800</td>
            <td>3,400</td>
          </tr>
          <tr>
            <th scope="row">Samaná</th>
            <td>Ecolodge Las Terrenas</td>
            <td>4,000</td>
            <td>4,800</td>
          </tr>
          <tr>
            <th scope="row">Constanza</th>
            <td>Casa de Montaña Valle Nuevo</td>
            <td>3,200</td>
            <td>3,800</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            {/* colSpan: "Promedio" ocupa dos columnas */}
            <th scope="row" colSpan={2}>Promedio</th>
            <td>3,375</td>
            <td>4,050</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export default Tarifas;
