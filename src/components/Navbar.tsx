export default function Navbar({ setPagina }: any) {
  return (
    <div>
      <button onClick={() => setPagina("inicio")}>Inicio</button>
      <button onClick={() => setPagina("buscar")}>Buscar</button>
    </div>
  );
}