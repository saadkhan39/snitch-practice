import { useEffect, useRef } from 'react'
import { RouterProvider } from 'react-router-dom'
import { routes } from './AppRoutes.jsx'
import useAuth from '../features/auth/hooks/useAuth.js'
import { useSelector } from 'react-redux'

const App = () => {

  const user = useSelector((state) => state.auth.user)
  console.log('Current user:', user)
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