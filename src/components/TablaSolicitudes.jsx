import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/css/gestionSolicitudes.css"

const TextoVerMas = ({ texto, maxChars = 80 }) => {
  const [expandido, setExpandido] = useState(false);

  if (!texto) return "—";

  const esLargo = texto.length > maxChars;

  return (
    <div>
      <div className={`gs-texto ${expandido ? "expandido" : ""}`}>
        {texto}
      </div>

      {esLargo && (
        <span
          className="gs-ver-mas"
          onClick={() => setExpandido(!expandido)}
        >
          {expandido ? "Ver menos" : "Ver más"}
        </span>
      )}
    </div>
  );
};

const TablaSolicitudes = ({ solicitudes = [] }) => {
  return (
    <div className="gs-table-wrapper">
      <table className="gs-table">
        <thead>
          <tr>
            <th width="10px">ID</th>
            <th>Solicitante</th>
            <th>Solicitud</th>
            <th>Estado</th>
            <th className="gs-actions-header">Acción</th>
          </tr>
        </thead>

        <tbody>
          {solicitudes.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                No hay solicitudes registradas
              </td>
            </tr>
          ) : (
            solicitudes.map((s) => (
              <tr key={s.id}>
                <td width="10px">{s.id}</td>
                <td>{s.nombre_solicitante}</td>

                {/* 🔹 TEXTO CON VER MÁS */}
                <td>
                  <TextoVerMas texto={s.actividad} />
                </td>

                {/* ESTADO */}
                <td>
                  <span className={`gs-badge ${s.estado.toLowerCase()}`}>
                    {s.estado}
                  </span>
                </td>

                {/* ACCIÓN */}
                <td className="gs-actions-cell">
                  <div className="gs-actions">
                    <Link
                      to="/nueva-actividad"
                      state={{
                        solicitudId: s.id,
                        solicitudNombre: s.nombre,
                      }}
                      className="gs-btn gs-btn-approve"
                      title="Crear actividad"
                    >
                      ➕
                    </Link>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TablaSolicitudes;
