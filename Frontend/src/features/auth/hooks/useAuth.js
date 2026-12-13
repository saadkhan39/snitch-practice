import { useCallback } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getMe, login, register } from '../service/auth.api.js'
import { setError, setInitializing, setLoading, setUser } from '../state/auth.slice.js'

const getErrorMessage = (error) => {
  const response = error.response?.data
  const validationMessages = response?.errors
    ?.map((item) => item.msg)
    .filter(Boolean)

  return (
    response?.message
    || validationMessages?.join(', ')
    || error.message
    || 'Something went wrong. Please try again.'
  )
}

const useAuth = () => {
  const dispatch = useDispatch()
  const { user, loading, initializing, error } = useSelector((state) => state.auth)

  const handleRegister = useCallback(async (userData) => {
    dispatch(setLoading(true))
    dispatch(setError(null))

    try {
      const data = await register(userData)
      dispatch(setUser(data.user))
      return data
    } catch (requestError) {
      dispatch(setError(getErrorMessage(requestError)))
      return null
    } finally {
      dispatch(setLoading(false))
    }
  }, [dispatch])

  const handleLogin = useCallback(async (userData) => {
    dispatch(setLoading(true))
    dispatch(setError(null))

    try {
      const data = await login(userData)
      dispatch(setUser(data.user))
      return data
    } catch (requestError) {
      dispatch(setError(getErrorMessage(requestError)))
      return null
    } finally {
      dispatch(setLoading(false))
    }
  }, [dispatch])

  const handleGetMe = useCallback(async () => {
    dispatch(setInitializing(true))
    dispatch(setError(null))

    try {
      const data = await getMe()
      dispatch(setUser(data.user))
      return data
    } catch (requestError) {
      dispatch(setUser(null))
      if (requestError.response?.status !== 401) {
        dispatch(setError(getErrorMessage(requestError)))
      }
      return null
    } finally {
      dispatch(setInitializing(false))
    }
  }, [dispatch])

  return { user, loading, initializing, error, handleRegister, handleLogin, handleGetMe }
}

export default useAuth
