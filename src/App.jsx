import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AuthLayout from "./layouts/AuthLayout";
import AppLayout from "./layouts/MainLayout";

import Login from "./pages/Login";
import MisSolicitudes from "./pages/MisSolicitudes";
import NuevaSolicitud from "./pages/NuevaSolicitud";
import GestionSolicitudes from "./pages/GestionSolicitudes";
import MisActividades from "./pages/MisActividades";
import NuevaActividad from "./pages/NuevaActividad";
import Historial from "./pages/Historial";
import Equipo from "./pages/Equipo";
import EditarAvance from "./pages/EditarAvance";
import VerActividad from "./pages/VerActividad";
import EditarActividad from "./pages/EditarActividad";
import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN → SIN SIDEBAR */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* SISTEMA → CON SIDEBAR */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<MisSolicitudes />} />
          <Route path="/nueva-solicitud" element={<NuevaSolicitud />} />
          <Route path="/gestion" element={<GestionSolicitudes />} />

          {/* ACTIVIDADES */}
          <Route path="/actividades" element={<MisActividades />} />
          <Route path="/nueva-actividad" element={<NuevaActividad />} />
          <Route path="/actividades/ver/:id" element={<VerActividad />} />
          <Route path="/actividades/editar/:id" element={<EditarActividad />} />
          <Route path="/actividades/hija/editar/:id" element={<EditarAvance />} />

          <Route path="/historial" element={<Historial />} />
          <Route path="/equipo" element={<Equipo />} />
        </Route>

        {/* CUALQUIER OTRA → LOGIN */}
        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
