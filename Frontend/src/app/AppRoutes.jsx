import { createBrowserRouter, Navigate } from 'react-router-dom'
import Login from '../features/auth/pages/Login.jsx'
import Register from '../features/auth/pages/Register.jsx'

export const routes = createBrowserRouter([
    {
        path: "/",
        element: <h1>welcome</h1>,
    },
    {
        path: "/login",
        element: <Login/>
    },
    {   
        path: "/register",
        element: <Register/>
    },
   
]);