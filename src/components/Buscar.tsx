export default function Buscar({ buscar, setBuscar, estudiantes }: any) {
  return (
    <div>
      <h2>Buscar</h2>

      <input
        placeholder="Buscar por nombre"
        value={buscar}
        onChange={(e) => setBuscar(e.target.value)}
      />

      {estudiantes
        .filter((e: any) =>
          e.nombre.toLowerCase().includes(buscar.toLowerCase())
        )
        .map((e: any) => (
          <p key={e.id}>{e.nombre} - {e.ci}</p>
        ))}
    </div>
  );
}