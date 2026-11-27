import { Route } from 'react-router-dom'
import SplashScreen from '../../components/layout/SplashScreen'
import LoginPage from '../../app/public/login/LoginPage'
import RegisterPage from '../public/register/RegisterPage'

export const publicRoutes = [
  <Route key="init" path="/" element={<SplashScreen />} />,
  <Route key="login" path="/login" element={<LoginPage />} />,
  <Route key="register" path="/register" element={<RegisterPage />} />,
]