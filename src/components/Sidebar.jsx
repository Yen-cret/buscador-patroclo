import { NavLink } from 'react-router-dom';
import './Sidebar.css';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

function Sidebar() {

    const { cerrarSesion } = useContext(AuthContext);

    return (
        <aside className="sidebar">

            <div className='sidebar-logo'>
                <h2>🐔 Patroclo</h2>
                <p style={{
                    color: '#94a3b8',
                    fontSize: '12px',
                    marginTop: '-10px'
                }}>
                    Sistema de Avistamientos
                </p>
            </div>

            <nav className='sidebar-menu'>

                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-item activo"
                            : "menu-item"
                    }
                    end
                >
                    🏠 Panel Principal
                </NavLink>

                <NavLink
                    to="/productos"
                    className={({ isActive }) =>
                        isActive
                            ? "menu-item activo"
                            : "menu-item"
                    }
                >
                    🐔 Avistamientos
                </NavLink>


            </nav>

            <div className='sidebar-footer'>
                <button
                    className='btn-logout'
                    onClick={cerrarSesion}
                >
                    🚪 Cerrar sesión
                </button>
            </div>

        </aside>
    );
};

export default Sidebar;