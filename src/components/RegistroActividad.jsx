import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../assets/css/registroActividad.css";

const RegistroActividad = () => {
  const navigate = useNavigate();

  const [actividadesPadre, setActividadesPadre] = useState([]);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    nombre: "",
    tipo: "",
    padreId: "",
    prioridad: "",
    responsable: "",
    fechaInicio: "",
    fechaFin: "",
  });

  // 🔹 Cargar actividades padre
  useEffect(() => {
    const actividades =
      JSON.parse(localStorage.getItem("actividades")) || [];

    const padres = actividades.filter(
      (a) => a.tipo === "padre" && a.activo !== false
    );

    setActividadesPadre(padres);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "tipo" && value === "padre" ? { padreId: "" } : {}),
    }));
  };

  const validarFormulario = () => {
    if (!form.nombre.trim()) return "El nombre es obligatorio";
    if (!form.tipo) return "El tipo es obligatorio";
    if (form.tipo === "hijo" && !form.padreId)
      return "Debe seleccionar una actividad padre";
    if (!form.prioridad) return "La prioridad es obligatoria";
    if (!form.responsable) return "El responsable es obligatorio";
    if (form.fechaFin < form.fechaInicio)
      return "La fecha fin no puede ser menor a la fecha inicio";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errorValidacion = validarFormulario();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    const actividades =
      JSON.parse(localStorage.getItem("actividades")) || [];

    const nuevaActividad = {
      id: Date.now(),
      nombre: form.nombre,
      tipo: form.tipo,
      padreId: form.tipo === "hijo" ? Number(form.padreId) : null,
      prioridad: form.prioridad,
      responsable: form.responsable,
      fechaInicio: form.fechaInicio,
      fechaFin: form.fechaFin,

      estado: "Pendiente",
      avances: 0,
      apoyos: "",
      descripcion: "",
      activo: true,
    };

    localStorage.setItem(
      "actividades",
      JSON.stringify([...actividades, nuevaActividad])
    );

    navigate("/actividades");
  };

  return (
    <form className="actividad-form" onSubmit={handleSubmit}>
      <h2 className="form-title">📝 Registro de Actividad</h2>

      {error && <p className="error-msg">{error}</p>}

      <div className="form-group">
        <label>Nombre</label>
        <input
          type="text"
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Tipo</label>
        <select name="tipo" value={form.tipo} onChange={handleChange}>
          <option value="">Seleccione</option>
          <option value="padre">Padre</option>
          <option value="hijo">Hijo</option>
        </select>
      </div>

      {form.tipo === "hijo" && (
        <div className="form-group">
          <label>Actividad padre</label>
          {actividadesPadre.length === 0 ? (
            <p className="error-msg">No existen actividades padre</p>
          ) : (
            <select
              name="padreId"
              value={form.padreId}
              onChange={handleChange}
            >
              <option value="">Seleccione</option>
              {actividadesPadre.map((padre) => (
                <option key={padre.id} value={padre.id}>
                  {padre.nombre}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      <div className="form-group">
        <label>Prioridad</label>
        <select
          name="prioridad"
          value={form.prioridad}
          onChange={handleChange}
        >
          <option value="">Seleccione</option>
          <option>Alta</option>
          <option>Media</option>
          <option>Baja</option>
        </select>
      </div>

      <div className="form-group">
        <label>Responsable</label>
        <select
          name="responsable"
          value={form.responsable}
          onChange={handleChange}
        >
          <option value="">Seleccione</option>
          <option>Juan</option>
          <option>Ana</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fecha inicio</label>
          <input
            type="date"
            name="fechaInicio"
            value={form.fechaInicio}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Fecha fin</label>
          <input
            type="date"
            name="fechaFin"
            value={form.fechaFin}
            onChange={handleChange}
          />
        </div>
      </div>

      <button className="btn-submit">💾 Guardar</button>
    </form>
  );
};

export default RegistroActividad;
