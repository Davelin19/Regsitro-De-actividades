import { useEffect, useState } from "react";
import TarjetaEquipo from "../components/TarjetaEquipo";
import "../assets/css/equipo.css";

const API_EQUIPO =
  "https://cv8qdx88-3000.use2.devtunnels.ms/api";

const Equipo = () => {
  const [equipo, setEquipo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${API_EQUIPO}/equipo`)
      .then((res) => {
           return res.json();               
      })
      .then((data) => {
        console.log(data)
        setEquipo(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Cargando equipo...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <section className="equipo-page">
      <h1 className="equipo-title">👥 Nuestro Equipo</h1>

      <div className="equipo-grid">
        {equipo.map((persona) => (
          <TarjetaEquipo
            key={persona.id}
            foto={persona.foto}
            nombre={persona.nombre}
            rol={persona.rol}
            cargo={persona.cargo}
          />
        ))}
      </div>
    </section>
  );
};

export default Equipo;
