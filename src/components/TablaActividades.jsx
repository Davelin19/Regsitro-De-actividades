import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/tablaActividades.css";

const TablaActividades = ({ actividades = [], onEliminar }) => {
  const [padreAbierto, setPadreAbierto] = useState(null);

  // 🔹 SOLO ACTIVIDADES PADRE
  const actividadesPadre = actividades.filter(
    (a) => a.tipo === "padre" && !a.eliminado
  );

  // 🔹 OBTENER HIJAS
  const obtenerHijas = (padreId) =>
    actividades.filter(
      (a) =>
        a.tipo === "hijo" &&
        a.padreId === padreId &&
        !a.eliminado
    );

  const togglePadre = (id) => {
    setPadreAbierto(padreAbierto === id ? null : id);
  };

  return (
    <div className="table-card">
      <table className="tabla-actividades">
        <thead>
          <tr>
            <th>#</th>
            <th>Actividad</th>
            <th>Estado</th>
            <th>Responsable</th>
            <th>Avances</th>
            <th>Apoyos</th>
            <th>Fecha inicio</th>
            <th>Fecha fin</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {actividadesPadre.length === 0 ? (
            <tr>
              <td colSpan="9" className="tabla-vacia">
                No hay actividades padre registradas
              </td>
            </tr>
          ) : (
            actividadesPadre.map((padre, index) => {
              const hijas = obtenerHijas(padre.id);
              const abierto = padreAbierto === padre.id;

              return (
                <>
                  {/* ===== PADRE ===== */}
                  <tr
                    key={padre.id}
                    className="fila-padre"
                    onClick={() => togglePadre(padre.id)}
                  >
                    <td>{index + 1}</td>
                    <strong className="padre-nombre">
                      {abierto ? "📂" : "📁"} {padre.nombre}
                    </strong>
                    <td>
                      <span
                        className={`estado ${padre.estado
                          .replace(" ", "-")
                          .toLowerCase()}`}
                      >
                        {padre.estado}
                      </span>
                    </td>

                    <td>{padre.responsable}</td>

                    <td>
                      <div className="avance-wrapper">
                        <div className="progress">
                          <div
                            className={`progress-bar ${
                              padre.avances < 50
                                ? "rojo"
                                : padre.avances < 80
                                ? "amarillo"
                                : "verde"
                            }`}
                            style={{ width: `${padre.avances}%` }}
                          />
                        </div>
                        <span className="avance-text">
                          {padre.avances}%
                        </span>
                      </div>
                    </td>

                    <td>
                      {padre.apoyos ? (
                        <ul className="lista-apoyos">
                          {padre.apoyos.split(",").map((a, i) => (
                            <li key={i}>{a.trim()}</li>
                          ))}
                        </ul>
                      ) : (
                        "—"
                      )}
                    </td>

                    <td>{padre.fechaInicio}</td>
                    <td>{padre.fechaFin}</td>

                    <td
                      className="acciones"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Link
                        to={`/actividades/ver/${padre.id}`}
                        className="btn ver"
                      >
                        👁
                      </Link>

                      <Link
                        to={`/actividades/editar/${padre.id}`}
                        className="btn editar"
                      >
                        ✏️
                      </Link>

                      <button
                        className="btn eliminar"
                        onClick={() => onEliminar(padre.id)}
                      >
                        🗑
                      </button>
                    </td>
                  </tr>

                  {/* ===== HIJAS ===== */}
                  {abierto &&
                    hijas.map((hija) => (
                      <tr key={hija.id} className="fila-hija">
                        <td></td>

                        <td className="hija-nombre">
                          ↳ {hija.nombre}
                        </td>

                        <td>
                          <span
                            className={`estado ${hija.estado
                              .replace(" ", "-")
                              .toLowerCase()}`}
                          >
                            {hija.estado}
                          </span>
                        </td>

                        <td>{hija.responsable}</td>

                        <td>
                          <div className="avance-wrapper">
                            <div className="progress">
                              <div
                                className="progress-bar verde"
                                style={{ width: `${hija.avances}%` }}
                              />
                            </div>
                            <span className="avance-text">
                              {hija.avances}%
                            </span>
                          </div>
                        </td>

                        <td>—</td>
                        <td>{hija.fechaInicio}</td>
                        <td>{hija.fechaFin}</td>

                        <td className="acciones">
                          <Link
                            to={`/actividades/ver/${hija.id}`}
                            className="btn ver"
                          >
                            👁
                          </Link>

                         <Link
                          to={`/actividades/editar/${hija.id}`}
                            className="btn editar"
                          >
                            ✏️
                          </Link>

                          <button
                            className="btn eliminar"
                            onClick={() => onEliminar(hija.id)}
                          >
                            🗑
                          </button>

                        </td>
                      </tr>
                    ))}
                </>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaActividades;
