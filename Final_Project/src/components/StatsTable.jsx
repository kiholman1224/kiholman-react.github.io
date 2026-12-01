const NOT_AVAILABLE = "—";

function formatNumber(value, suffix = "") {
  return value === null ? NOT_AVAILABLE : `${value.toLocaleString()}${suffix}`;
}

// One responsive table of world statistics. The wrapper scrolls sideways on
// narrow phones instead of squashing the columns.
export default function StatsTable({ title, worlds }) {
  return (
    <section className="table-wrap" tabIndex={0} aria-label={`${title} table, scrollable`}>
      <table>
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Diameter (km)</th>
            <th scope="col">Distance from Sun (AU)</th>
            <th scope="col">Surface gravity (m/s²)</th>
            <th scope="col">Avg. temperature (°C)</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          {worlds.map((world) => (
            <tr key={world.name}>
              <th scope="row">{world.name}</th>
              <td>{formatNumber(world.diameterKm)}</td>
              <td>{formatNumber(world.distanceAu)}</td>
              <td>{formatNumber(world.gravity)}</td>
              <td>{formatNumber(world.temperatureC)}</td>
              <td>{world.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
