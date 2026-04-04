import React from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import ProductList from './pages/ProductList'
import Cart from './pages/Cart'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'

const App = () => {
  return (
<BrowserRouter>
<Routes>

<Route path='/' element={<ProductList/>} />
<Route path='/login' element={<Login/>}/>
<Route path='/register' element={<Register/>}/>

<Route path='/sell' element={
  <ProtectedRoute>
    <Sell/>
  </ProtectedRoute>
} />
</Routes>
</BrowserRouter>

  )
}

export default App
