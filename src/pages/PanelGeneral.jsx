function PanelGeneral() {

  const cardStyle = {
    background: "white",
    padding: "25px",
    width: "220px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    textAlign: "center"
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px"
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          color: "#0f172a",
          marginBottom: "10px"
        }}
      >
        🐔 Buscador de Patroclo
      </h1>

      <h2
        style={{
          color: "#334155"
        }}
      >
        Panel Principal
      </h2>

      <p
        style={{
          color: "#64748b",
          fontSize: "18px"
        }}
      >
        Sistema de seguimiento y registro de avistamientos de Patroclo.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "40px",
          flexWrap: "wrap"
        }}
      >
        <div style={cardStyle}>
          <div style={{ fontSize: "40px" }}>🐔</div>
          <h3>Patroclo</h3>
          <p>Estado: Activo</p>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: "40px" }}>📍</div>
          <h3>4</h3>
          <p>Avistamientos registrados</p>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: "40px" }}>🔍</div>
          <h3>Búsqueda Activa</h3>
          <p>Patroclo sigue siendo rastreado</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "white",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          maxWidth: "800px",
          marginLeft: "auto",
          marginRight: "auto"
        }}
      >
        <h3>📋 Resumen del Sistema</h3>

        <p>
          Esta aplicación permite registrar, consultar y administrar
          avistamientos de Patroclo mediante una interfaz desarrollada
          en React.
        </p>

        <p>
        </p>
      </div>

    </div>
  );
}

export default PanelGeneral;