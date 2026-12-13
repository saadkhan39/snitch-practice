import { useEffect, useRef } from 'react'
import { RouterProvider } from 'react-router-dom'
import { routes } from './AppRoutes.jsx'
import useAuth from '../features/auth/hooks/useAuth.js'

const App = () => {
  const { handleGetMe } = useAuth()
  const hasLoadedUser = useRef(false)

  useEffect(() => {
    if (hasLoadedUser.current) return
    hasLoadedUser.current = true
    handleGetMe()
  }, [handleGetMe])

  return <RouterProvider router={routes} />
}

export default App