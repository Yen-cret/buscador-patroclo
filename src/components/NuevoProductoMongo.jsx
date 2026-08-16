import { useState } from 'react';

export default function NuevoProductoMongo() {

    const [ubicacion, setUbicacion] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [enviando, setEnviando] = useState(false);

    const API_URL = 'http://localhost:5001/patroclo';

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setEnviando(true);

        const nuevoReporte = {
            ubicacion,
            descripcion
        };

        try {

            const respuesta = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(nuevoReporte)
            });

            if (respuesta.ok) {

                alert('Avistamiento guardado correctamente');

                setUbicacion('');
                setDescripcion('');

            } else {

                alert('Error al guardar el avistamiento');

            }

        } catch (error) {

            console.error(error);
            alert('No fue posible conectar con el servidor');

        } finally {

            setEnviando(false);

        }
    };

    return (
        <form
            onSubmit={manejarEnvio}
            style={{
                background: '#fff',
                padding: '20px',
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                width: '300px'
            }}
        >
            <h3>🐔 Nuevo Avistamiento de Patroclo</h3>

            <input
                type="text"
                placeholder="Lugar donde fue visto Patroclo"
                value={ubicacion}
                onChange={(e) => setUbicacion(e.target.value)}
                required
                style={{
                    display: 'block',
                    width: '100%',
                    marginBottom: '10px',
                    padding: '8px'
                }}
            />

            <textarea
                placeholder="Describe el avistamiento"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                required
                style={{
                    display: 'block',
                    width: '100%',
                    marginBottom: '15px',
                    padding: '8px',
                    minHeight: '80px'
                }}
            />

            <button
                type="submit"
                disabled={enviando}
                style={{
                    background: '#3b82f6',
                    color: 'white',
                    padding: '10px',
                    width: '100%',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                }}
            >
                {enviando
                    ? 'Guardando avistamiento...'
                    : 'Guardar Avistamiento'}
            </button>
        </form>
    );
}