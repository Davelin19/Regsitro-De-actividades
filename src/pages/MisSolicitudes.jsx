import { useEffect, useState } from "react";
import TablaSolicitudes from "../components/TablaSolicitudes";
import "../assets/css/tablaSolicitudes.css";

const API_SOLICITUDES =
  "https://cv8qdx88-3000.use2.devtunnels.ms/api";

const MisSolicitudes = () => {
  const [solicitudes, setSolicitudes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_SOLICITUDES}/solicitudes/`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Error al cargar solicitudes");
        }
        return res.json();
      })
      .then((data) => {
        setSolicitudes(data);
      })
      .catch((err) => {
        console.error("Error cargando solicitudes:", err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="content">
      <div className="page-wrapper">
        <div className="card">
          <h1 className="page-title">Mis Solicitudes</h1>
          <p className="page-description">
            Listado de todas las solicitudes que has realizado.
          </p>

          {loading ? (
            <p>Cargando solicitudes...</p>
          ) : (
            <TablaSolicitudes solicitudes={solicitudes} />
          )}
        </div>
      </div>
    </div>
  );
};

export default MisSolicitudes;
