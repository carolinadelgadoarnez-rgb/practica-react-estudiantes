export default function Formulario({
  nombre,
  setNombre,
  ci,
  setCi,
  guardar,
  editando
}: any) {
  return (
    <div>
      <h2>Registro de estudiante</h2>

      <input
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <input
        placeholder="CI"
        value={ci}
        onChange={(e) => setCi(e.target.value)}
      />

      <button onClick={guardar}>
        {editando ? "Actualizar" : "Agregar"}
      </button>
    </div>
  );
}