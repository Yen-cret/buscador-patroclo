import InventarioMongo from "../components/InventarioMongo";
import NuevoProductoMongo from "../components/NuevoProductoMongo";

function Productos() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f8fafc, #dbeafe)",
        padding: "20px"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "3rem",
          color: "#0f172a"
        }}
      >
        🐔 Buscador de Patroclo
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#64748b",
          marginBottom: "30px"
        }}
      >
        Sistema de seguimiento y registro de avistamientos
      </p>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "30px"
        }}
      >
        <div className="card-stat">
          📍 4 Avistamientos
        </div>

        <div className="card-stat">
          🐔 Patroclo Detectado
        </div>

        <div className="card-stat">
          ✅ Sistema Activo
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "40px",
          marginTop: "20px"
        }}
      >
        <div>
          <NuevoProductoMongo />
        </div>

        <div style={{ flexGrow: 1 }}>
          <InventarioMongo />
        </div>
      </div>
    </div>
  );
}

export default Productos;