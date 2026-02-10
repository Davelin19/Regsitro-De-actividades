import { useEffect, useState } from "react";
import TablaActividades from "../components/TablaActividades";

export default function GestionActividades() {
  const [actividades, setActividades] = useState([]);

  // 🔹 CARGAR ACTIVIDADES DESDE LOCALSTORAGE
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("actividades")) || [];
    setActividades(data);
  }, []);

  // 🔴 BORRADO LÓGICO (SE GUARDA)
  const eliminarActividad = (id) => {
    if (!window.confirm("¿Deseas eliminar esta actividad?")) return;

    const actualizadas = actividades.map((a) =>
      a.id === id ? { ...a, eliminado: true } : a
    );

    setActividades(actualizadas);
    localStorage.setItem("actividades", JSON.stringify(actualizadas));
  };

  return (
    <div className="table-card">
      <h1>Gestión de Actividades</h1>
      <p>Administra las actividades del proyecto</p>

      <TablaActividades
        actividades={actividades.filter((a) => !a.eliminado)}
        onEliminar={eliminarActividad}
      />
    </div>
  );
}
