import { useState } from "react";
import Navbar from "./components/Navbar";
import Formulario from "./components/Formulario";
import Lista from "./components/Lista";
import Buscar from "./components/Buscar";

function App() {
  const [estudiantes, setEstudiantes] = useState<any[]>([]);
  const [nombre, setNombre] = useState("");
  const [ci, setCi] = useState("");
  const [editando, setEditando] = useState<any>(null);
  const [buscar, setBuscar] = useState("");
  const [pagina, setPagina] = useState("inicio");

  // GUARDAR (crear / editar)
  const guardar = () => {
    if (!nombre || !ci) return;

    if (editando) {
      setEstudiantes(
        estudiantes.map((e) =>
          e.id === editando.id ? { ...e, nombre, ci } : e
        )
      );
      setEditando(null);
    } else {
      setEstudiantes([
        ...estudiantes,
        { id: Date.now(), nombre, ci }
      ]);
    }

    setNombre("");
    setCi("");
  };

  // ELIMINAR
  const eliminar = (id: number) => {
    setEstudiantes(estudiantes.filter((e) => e.id !== id));
  };

  // EDITAR
  const editar = (e: any) => {
    setNombre(e.nombre);
    setCi(e.ci);
    setEditando(e);
    setPagina("inicio");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sistema de Estudiantes</h1>

      {/* NAVBAR */}
      <Navbar setPagina={setPagina} />

      {/* ================= INICIO ================= */}
      {pagina === "inicio" && (
        <div>
          <Formulario
            nombre={nombre}
            setNombre={setNombre}
            ci={ci}
            setCi={setCi}
            guardar={guardar}
            editando={editando}
          />

          <hr />

          <Lista
            estudiantes={estudiantes}
            editar={editar}
            eliminar={eliminar}
          />
        </div>
      )}

      {/* ================= BUSCAR ================= */}
      {pagina === "buscar" && (
        <Buscar
          buscar={buscar}
          setBuscar={setBuscar}
          estudiantes={estudiantes}
        />
      )}
    </div>
  );
}

export default App;