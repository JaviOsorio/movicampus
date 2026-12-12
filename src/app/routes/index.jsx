import { Navigate, Route, Routes } from 'react-router-dom'
import { protectedRoutes } from './protectedRoutes'
import { publicRoutes } from './publicRoutes'

export const AppRoutes = () => (
  <Routes>
    {publicRoutes}
    {protectedRoutes}
    {/* Cualquier URL desconocida vuelve a la bienvenida. */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)
