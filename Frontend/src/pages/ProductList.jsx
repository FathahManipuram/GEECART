import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../features/products/productSlice'
import { addToCart } from '../features/cart/cartSlice'
import Card from '../components/Ui/Card'

const ProductList = () => {
	const dispatch= useDispatch()
	const {items}=useSelector((state)=> state.products)

useEffect(()=>{
	dispatch(fetchProducts())
},[])

  return (
	<div className='grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] px-4 md:px-12 lg:px-24 mx-auto max-w-7xl gap-12'>
	  {items.map((item)=>(
		// <div key={item.id}>
		// 	<h3>{item.title}</h3>
		// 	<p>{item.price}</p>
		// 	<button onClick={()=> dispatch(addToCart(item))}>Add to cart</button>
		// </div>
		<Card item={item}/>

		
	  ))}

	  <Card />
	</div>
  )
}

export default ProductList
