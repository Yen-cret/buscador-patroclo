import { useState, useEffect } from 'react';

export default function InventarioMongo() {
  const [reportes, setReportes] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5001/patroclo';

  const obtenerReportes = async () => {
    try {
      const respuesta = await fetch(API_URL);

      if (!respuesta.ok) {
        throw new Error('Fallo al conectar...');
      }

      const datos = await respuesta.json();
      setReportes(datos);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    obtenerReportes();
  }, []);

  const eliminarReporte = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este reporte?')) return;

    try {
      const respuesta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (respuesta.ok) {
        const nuevaLista = reportes.filter(
          (reporte) => reporte.id !== id
        );

        setReportes(nuevaLista);

        alert('Reporte eliminado correctamente');
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (cargando) {
    return <h3>Consultando avistamientos...</h3>;
  }

  if (error) {
    return <h3 style={{ color: 'red' }}>{error}</h3>;
  }

  return (
    <div
      style={{
        background: '#f8fafc',
        padding: '20px',
        borderRadius: '8px'
      }}
    >
      <h2 style={{ color: 'black' }}>
        🐔 Avistamientos Registrados
      </h2>

      <ul
        style={{
          listStyle: 'none',
          padding: '0'
        }}
      >
        {reportes.map((reporte) => (
          <li
            key={reporte.id}
            style={{
              padding: '15px',
              border: '1px solid #cbd5e1',
              background: 'white',
              marginBottom: '10px',
              borderRadius: '12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.08)'
            }}
          >
            <div>
              <strong
                style={{
                  fontSize: '1.1rem',
                  color: '#0f172a'
                }}
              >
                📍 {reporte.ubicacion}
              </strong>

              <p
                style={{
                  margin: '5px 0 0 0',
                  color: '#10b981',
                  fontWeight: 'bold'
                }}
              >
                {reporte.descripcion}
              </p>
            </div>

            <button
              onClick={() => eliminarReporte(reporte.id)}
              style={{
                background: '#ef4444',
                color: 'white',
                border: 'none',
                padding: '8px 12px',
                cursor: 'pointer',
                fontWeight: 'bold',
                borderRadius: '5px'
              }}
            >
              ❌ Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}