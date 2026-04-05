import React from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Sell from './pages/Sell'
import Navbar from './components/Navbar'
import MainLayout from './components/MainLayout'
import { ToastContainer } from 'react-toastify'

const App = () => {
  return (
<BrowserRouter>
 <ToastContainer/>
<Routes>
<Route element={<MainLayout/>}>
<Route path='/' element={<ProductList/>} />
<Route path='/sell' element={
  <ProtectedRoute>
    <Sell/>
  </ProtectedRoute>
} />

</Route>

<Route path='/auth/login' element={<Login/>}/>
<Route path='/auth/register' element={<Register/>}/>
</Routes>
</BrowserRouter>

  )
}

export default App
