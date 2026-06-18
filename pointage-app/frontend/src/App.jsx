import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider } from "./store/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"

import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import Pointage from "./pages/Pointage"
import Historique from "./pages/Historique"
import Conges from "./pages/Conges"
import AdminDashboard from "./pages/admin/AdminDashboard"
import AdminConges from "./pages/admin/AdminConges"
import AdminEmployes from "./pages/admin/AdminEmployes"
import AdminQRCode from "./pages/admin/AdminQRCode"
import Layout from "./components/Layout"

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />

                    <Route path="/" element={
                        <ProtectedRoute><Layout /></ProtectedRoute>
                    }>
                        <Route index element={<Navigate to="/dashboard" replace />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="pointage" element={<Pointage />} />
                        <Route path="historique" element={<Historique />} />
                        <Route path="conges" element={<Conges />} />

                        <Route path="admin/dashboard" element={
                            <ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>
                        } />
                        <Route path="admin/conges" element={
                            <ProtectedRoute adminOnly><AdminConges /></ProtectedRoute>
                        } />
                        <Route path="admin/employes" element={
                            <ProtectedRoute adminOnly><AdminEmployes /></ProtectedRoute>
                        } />
                        <Route path="admin/qrcode" element={
                            <ProtectedRoute adminOnly><AdminQRCode /></ProtectedRoute>
                        } />
                    </Route>

                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}