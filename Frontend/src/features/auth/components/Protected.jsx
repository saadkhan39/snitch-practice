import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const Protected = ({children,role ="buyer"}) => {
  const { user, initializing } = useSelector((state) => state.auth)
 
   if(initializing){
    return <div>Loading...</div>
  }
   
  if (!user) {
    return <Navigate to="/login" />
  }

  if(user.role !== role){
    return <Navigate to="/" />
  }

  return children
}

export default Protected