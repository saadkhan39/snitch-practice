import { createBrowserRouter } from 'react-router-dom'
import Login from '../features/auth/pages/Login.jsx'
import Register from '../features/auth/pages/Register.jsx'
import CreateProduct from '../features/products/pages/CreateProduct.jsx'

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
    {
        path: "/seller/create-product",
        element: <CreateProduct />,
    },
    
   
]);