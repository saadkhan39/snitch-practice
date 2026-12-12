import React from 'react'
import {routes} from './AppRoutes.jsx'
import { RouterProvider } from 'react-router-dom';

const App = () => {
  return (
    <RouterProvider router={routes} />
  )
}

export default App