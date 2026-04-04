import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, updateQty } from '../features/cart/cartSlice'

const Cart = () => {
	const dispatch= useDispatch()
	const {items}= useSelector((state)=> state.cart)
  return (
	<div>
		<h1>Cart</h1>
	  {items.map((item)=>(
		<div key={item.id}>
			<h3>{item.title}</h3>
			<p>{item.price}</p>
			<p>{item.qty}</p>
			<button onClick={()=> dispatch(updateQty(item))}>Add Qty</button>
			<button onClick={()=> dispatch(removeFromCart(item))}>Remove</button>
		</div>
	  ))}
	</div>
  )
}

export default Cart
