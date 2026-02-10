import { Eye, Pencil, Trash2 } from "lucide-react";
import "../assets/css/historial.css";

const TablaHistorialActividades = ({
  actividades = [],
  onVer,
  onEditar,
  onEliminar,
}) => {
  // Filtrar solo actividades completadas
  const actividadesCompletadas = actividades.filter(
    (act) => act.estado?.toLowerCase() === "completada"
  );

  return (
    <div className="tabla-historial-container">
      <table className="tabla-historial">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Responsable</th>
            <th>Estado</th>
            <th>Evidencias</th>
            <th>Fecha inicio</th>
            <th>Fecha fin</th>
            <th className="acciones-header">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {actividadesCompletadas.length === 0 ? (
            <tr>
              <td colSpan="7" className="tabla-vacia">
                No hay actividades completadas
              </td>
            </tr>
          ) : (
            actividadesCompletadas.map((actividad) => (
              <tr key={actividad.id} className="fila">
                <td>{actividad.nombre}</td>
                <td>{actividad.responsable}</td>
                <td>
                  <span className="estado-completado">
                    {actividad.estado}
                  </span>
                </td>
                <td>
                  {actividad.evidencia ? (
                    <a
                      href={actividad.evidencia}
                      target="_blank"
                      rel="noreferrer"
                      className="link-evidencia"
                    >
                      Ver evidencia
                    </a>
                  ) : (
                    <span className="sin-evidencia">
                      No disponible
                    </span>
                  )}
                </td>
                <td>{actividad.fechaInicio}</td>
                <td>{actividad.fechaFin}</td>
                <td>
                  <div className="acciones">
                    <button
                      className="btn ver"
                      onClick={() => onVer?.(actividad)}
                      title="Ver"
                    >
                      <Eye size={18} />
                    </button>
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

export default TablaHistorialActividades;
