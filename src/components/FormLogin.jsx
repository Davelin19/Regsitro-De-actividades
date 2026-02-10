import React, { useState } from "react";
import http from "../services/http";

export const FormLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const getToken = async () => {
    try {
      if (localStorage.getItem("token") != null) {
        window.location.href = "/solicitudes";
        return;
      }
      const response = await http.post("/oauth/token", {
        client_id: import.meta.env.VITE_CLIENT_ID,
        client_secret: import.meta.env.VITE_GRANT_TYPE,
        grant_type: import.meta.env.VITE_GRANT_TYPE,
        username: username,
        password: password,
      });
      const data = await response.data;
      localStorage.setItem("token", data.access_token);
      window.location.href = "/solicitudes";
    } catch (error) {
      console.error("Error al obtener el token:", error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getToken();
  };

  return (
    <form id="form" method="POST" action="/solicitudes" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Usuario del Sistema</label>
        <input
          type="text"
          placeholder="Usuario del aplicativo"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Contraseña</label>
        <input
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit">INGRESAR</button>
    </form>
  );
};

export default FormLogin;
