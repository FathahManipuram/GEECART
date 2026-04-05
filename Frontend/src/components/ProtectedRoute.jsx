import React from 'react'
import { useSelector } from 'react-redux'
import {Navigate } from 'react-router-dom'
import Navbar from './Navbar'

const ProtectedRoute = ({children}) => {
	const {token}= useSelector((state)=> state.auth)
  

  if(!token){
 <Navigate to="/login" />
	}
  return (
	<>
  <Navbar/>
{children}
	</>
  )
  

}

export default ProtectedRoute
