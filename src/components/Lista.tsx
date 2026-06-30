export default function Lista({ estudiantes, editar, eliminar }: any) {
  return (
    <div>
      <h2>Lista de estudiantes</h2>

      {estudiantes.map((e: any) => (
        <div key={e.id} style={{ marginBottom: "10px" }}>
          <p>{e.nombre} - {e.ci}</p>

          <button onClick={() => editar(e)}>
            Editar
          </button>

          <button onClick={() => eliminar(e.id)}>
            Eliminar
          </button>
        </div>
      ))}
    </div>
  );
}