import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productSlice'

const ProductList = () => {
	const dispatch= useDispatch()
	const {items}=useSelector((state)=> state.products)

useEffect(()=>{
	dispatch(fetchProducts())
},[])

  return (
	<div>
		<h1>Product list</h1>
	  {items.map((item)=>(
		<div key={item.id}>
			<h3>{item.title}</h3>
			<p>{item.price}</p>
		</div>
	  ))}
	</div>
  )
}

export default ProductList
