import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../assets/css/editarActividad.css";

export default function EditarActividad() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  // 🔹 CARGAR ACTIVIDAD DESDE LOCALSTORAGE
  useEffect(() => {
    const actividades = JSON.parse(localStorage.getItem("actividades")) || [];
    const actividad = actividades.find((a) => a.id === Number(id));

    if (!actividad) {
      setError("No se encontró la actividad");
      return;
    }

    setForm({ ...actividad });
  }, [id]);

const handleChange = (e) => {
  let { name, value } = e.target;

  if (name === "avances") {
    value = Number(value);
  }

  setForm((prev) => {
    let nuevoEstado = prev.estado;

    if (name === "estado") {
      nuevoEstado = value;
    }

    if (name === "avances" && value === 100) {
      nuevoEstado = "Completada";
    }

    return {
      ...prev,
      [name]: value,
      estado: nuevoEstado,
    };
  });
};


  // ✅ VALIDACIONES
  const validarFormulario = () => {
    if (!form.nombre.trim()) return "El nombre es obligatorio";
    if (form.avances < 0 || form.avances > 100)
      return "El avance debe estar entre 0 y 100";
    if (form.fechaFin < form.fechaInicio)
      return "La fecha fin no puede ser menor a la fecha inicio";
    return "";
  };

  // 💾 GUARDAR CAMBIOS
  const handleSubmit = (e) => {
    e.preventDefault();

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    const actividades = JSON.parse(localStorage.getItem("actividades")) || [];

    const actualizadas = actividades.map((a) =>
      a.id === Number(id) ? { ...a, ...form } : a
    );

    localStorage.setItem("actividades", JSON.stringify(actualizadas));
    alert("Actividad actualizada correctamente");
    navigate("/actividades");
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (!form) return <p>Cargando...</p>;

  return (
    <div className="editar-container">
      <div className="editar-card">
        <h1>✏️ Editar Actividad</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre</label>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Estado</label>
             <select
              name="estado"
              value={form.estado}
              onChange={handleChange}
            >
              <option value="Pendiente">Pendiente</option>
              <option value="En progreso">En progreso</option>
              <option value="Completada">Completada</option>
            </select>
            </div>

            <div className="form-group">
              <label>Responsable</label>
              <input
                type="text"
                name="responsable"
                value={form.responsable}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* 📊 AVANCES */}
          <div className="form-group">
            <label>Avance: {form.avances}%</label>
            <input
              type="range"
              min="0"
              max="100"
              name="avances"
              value={form.avances}
              onChange={handleChange}
            />
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${form.avances}%` }}
              ></div>
            </div>
          </div>

          <div className="form-group">
            <label>Apoyos</label>
            <input
              type="text"
              name="apoyos"
              value={form.apoyos}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fecha Inicio</label>
              <input
                type="date"
                name="fechaInicio"
                value={form.fechaInicio}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Fecha Fin</label>
              <input
                type="date"
                name="fechaFin"
                value={form.fechaFin}
                onChange={handleChange}
              />
            </div>
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn-save">
              💾 Guardar
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => navigate(-1)}
            >
              ⬅ Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
