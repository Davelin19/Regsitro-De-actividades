import { useState, useEffect } from "react";
import "../assets/css/FormularioActividad.css";

export default function FormularioActividad({ onCerrar }) {
  const [formulario, setFormulario] = useState({
    fecha: "",
    solicitante: "",
    nombre: "",
    justificacion: "",
  });

  useEffect(() => {
    const hoy = new Date().toISOString().split("T")[0];
    setFormulario((prev) => ({ ...prev, fecha: hoy }));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormulario((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const solicitudesGuardadas =
      JSON.parse(localStorage.getItem("solicitudes")) || [];

    const nuevaSolicitud = {
      id: Date.now(), // ✅ mejor que length + 1
      fecha: formulario.fecha,
      solicitante: formulario.solicitante,
      nombre: formulario.nombre,
      justificacion: formulario.justificacion,
      estado: "Pendiente",
    };

    localStorage.setItem(
      "solicitudes",
      JSON.stringify([...solicitudesGuardadas, nuevaSolicitud])
    );

    alert("Solicitud registrada correctamente");
    onCerrar();
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Nueva Solicitud</h2>
      <p className="form-subtitle">
        Complete la información requerida para registrar la actividad
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Fecha</label>
            <input
              type="date"
              value={formulario.fecha}
              disabled
              className="form-input"
            />
          </div>

          {/* 🔽 SELECT SOLICITANTE */}
          <div className="form-group">
            <label className="form-label">Solicitante</label>
            <select
              name="solicitante"
              value={formulario.solicitante}
              onChange={handleChange}
              required
              className="form-input"
            >
              <option value="">Seleccione</option>
              <option value="José Ricardo">José Ricardo</option>
              <option value="Carlos Herrera">Carlos Herrera</option>
              <option value="Daniel Ojeda">Daniel Ojeda</option>
            </select>
          </div>

          <div className="form-group full">
            <label className="form-label">Actividad</label>
            <input
              type="text"
              name="nombre"
              value={formulario.nombre}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Describa la actividad"
            />
          </div>

          <div className="form-group full">
            <label className="form-label">Justificación</label>
            <textarea
              name="justificacion"
              rows="5"
              value={formulario.justificacion}
              onChange={handleChange}
              required
              className="form-textarea"
              placeholder="Explique el motivo"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCerrar} className="btn-cancel">
            Cancelar
          </button>

          <button type="submit" className="btn-submit">
            Enviar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
}
