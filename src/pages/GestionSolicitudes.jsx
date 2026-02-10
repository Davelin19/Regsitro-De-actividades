import { useState, useEffect } from "react";
import "../assets/css/gestionSolicitudes.css";

const API_SOLICITUDES =
  "https://cv8qdx88-3000.use2.devtunnels.ms/api";

export default function GestionSolicitudes() {
  const [solicitudes, setSolicitudes] = useState([]);

  // =========================
  // GET → CARGAR SOLICITUDES
  // =========================
  useEffect(() => {
    fetch(`${API_SOLICITUDES}/solicitudes`)
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar solicitudes");
        return res.json();
      })
      .then(setSolicitudes)
      .catch((err) =>
        console.error("Error cargando solicitudes:", err)
      );
  }, []);

  // =========================
  // PATCH → DECISIÓN
  // =========================
  const decidirSolicitud = (id, estado, observaciones = "") => {
    fetch(`${API_SOLICITUDES}/solicitudes/${id}/decision`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ estado, observaciones }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Error al decidir solicitud");
        return res.json();
      })
      .then(() => {
        setSolicitudes((prev) =>
          prev.map((s) =>
            s.id === id ? { ...s, estado, observaciones } : s
          )
        );
      })
      .catch((err) =>
        console.error("Error al decidir solicitud:", err)
      );
  };

  return (
    <div className="gs-container">
      <div className="gs-card">

        {/* HEADER */}
        <div className="gs-header">
          <h1 className="gs-title">Gestión de Solicitudes</h1>
          <p className="gs-subtitle">
            Administración y control de solicitudes registradas
          </p>
        </div>

        {/* TABLA */}
        <div className="gs-table-wrapper">
         <table className="gs-table">
  <thead>
    <tr>
      <th>Fecha</th>
      <th>Solicitante</th>
      <th>Actividad</th>
      <th>Justificación</th>
      <th>Observaciones</th>
      <th>Estado</th>
      <th>Acciones</th>
    </tr>
  </thead>

  <tbody>
    {solicitudes.length === 0 ? (
      <tr>
        <td colSpan="7" className="tabla-vacia">
          No hay solicitudes registradas
        </td>
      </tr>
    ) : (
      solicitudes.map((s) => (
        <tr key={s.id}>
          <td>{new Date(s.fecha_solicitud).toLocaleString()}</td>
          <td>{s.nombre_solicitante}</td>
          <td>{s.actividad}</td>

          {/* JUSTIFICACIÓN */}
          <td className="col-texto">
            {s.justificacion || "—"}
          </td>

          {/* OBSERVACIONES */}
          <td className="col-texto observacion">
            {s.observaciones || "—"}
          </td>

          {/* ESTADO */}
          <td>
            <span
              className={`gs-badge ${s.estado.toLowerCase().trim()}`}
            >
              {s.estado}
            </span>
          </td>

          {/* ACCIONES */}
          <td className="gs-actions">
            <span>
            <button
              className="gs-btn gs-btn-approve"
              disabled={s.estado === "Aprobada"}
              onClick={() =>
                decidirSolicitud(s.id, "Aprobada")
              }
            >
              ✔
            </button>
            </span>
              <span>
            <button
              className="gs-btn gs-btn-reject"
              disabled={s.estado === "Rechazada"}
              onClick={() => {
                const obs = prompt("Motivo del rechazo:");
                if (obs) {
                  decidirSolicitud(s.id, "Rechazada", obs);
                }
              }}
            >
              ✖
            </button>
            </span>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>

        </div>
      </div>
    </div>
  );
}
