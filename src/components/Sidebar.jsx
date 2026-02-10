import { Link } from "react-router-dom";
import "../assets/css/sidebar.css";

const Sidebar = ({ abierto, setAbierto }) => {
  return (
    <>
      {/* BOTÓN FLOTANTE */}
      {!abierto && (
        <button
          className="floating-toggle"
          onClick={() => setAbierto(true)}
        >
          ☰
        </button>
      )}

      <aside className={`sidebar ${!abierto ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-title">Sistema</h2>
          <button className="toggle-btn" onClick={() => setAbierto(false)}>
            ☰
          </button>
        </div>

        <nav className="sidebar-menu">
          <div className="menu-section">
            <p className="menu-title">Solicitudes</p>
            <Link to="/" className="menu-item">📄 Mis Solicitudes</Link>
            <Link to="/nueva-solicitud" className="menu-item">➕ Registrar Solicitud</Link>
            <Link to="/gestion" className="menu-item">🛠 Gestión Solicitudes</Link>
          </div>

          <div className="menu-section">
            <p className="menu-title">Matriz de Actividades</p>
            <Link to="/actividades" className="menu-item">📋 Mis Actividades</Link>
            <Link to="/nueva-actividad" className="menu-item">➕ Registrar Actividad</Link>
            <Link to="/historial" className="menu-item">🕒 Historial</Link>
            <Link to="/equipo" className="menu-item">👥 Equipo</Link>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
