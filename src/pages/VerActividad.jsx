import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../assets/css/verActividad.css";

const VerActividad = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [actividad, setActividad] = useState(null);

  useEffect(() => {
    const actividades = JSON.parse(localStorage.getItem("actividades")) || [];
    const encontrada = actividades.find(
      (a) => a.id === Number(id)
    );
    setActividad(encontrada);
  }, [id]);

  if (!actividad) {
    return <p>No se encontró la actividad</p>;
  }

  return (
    <div className="ver-actividad-container">
      <div className="ver-actividad-card">
        <h1 className="ver-title">Detalle de la Actividad</h1>

        <div className="ver-grid">
          <div>
            <span>Actividad</span>
            <p>{actividad.nombre}</p>
          </div>

          <div>
            <span>Estado</span>
            <p className={`estado ${actividad.estado.toLowerCase().replace(" ", "-")}`}>
              {actividad.estado}
            </p>
          </div>

          <div>
            <span>Responsable</span>
            <p>{actividad.responsable}</p>
          </div>

          <div>
            <span>Avance</span>
            <p>{actividad.avances}%</p>
          </div>

          <div>
            <span>Apoyos</span>
            <p>{actividad.apoyos}</p>
          </div>

          <div>
            <span>Fecha Inicio</span>
            <p>{actividad.fechaInicio}</p>
          </div>

          <div>
            <span>Fecha Fin</span>
            <p>{actividad.fechaFin}</p>
          </div>
        </div>

        <div className="ver-descripcion">
          <span>Descripción</span>
          <p>{actividad.descripcion}</p>
        </div>

        <div className="ver-actions">
          <button onClick={() => navigate(-1)} className="btn-volver">
            ⬅ Volver
          </button>

          <button
            onClick={() => navigate(`/actividades/editar/${actividad.id}`)}
            className="btn-editar"
          >
            ✏️ Editar
          </button>
        </div>
      </div>
    </div>
  );
};

export default VerActividad;
