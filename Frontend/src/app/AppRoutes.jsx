import { createBrowserRouter, Navigate } from 'react-router-dom'
import Login from '../features/auth/pages/Login.jsx'
import Register from '../features/auth/pages/Register.jsx'

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/login" replace />,
    },
    {
        path: "/login",
        element: <Login/>
    },
    {   
        path: "/register",
        element: <Register/>
    },
    {
        path: "*",
        element: <Navigate to="/login" replace />,
    },
]);