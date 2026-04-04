import { createSlice } from "@reduxjs/toolkit";



const cartSlice= createSlice({
	name:"cart",
	initialState:{
		items:[]
	},
	reducers:{
		addToCart: (state, action)=>{
			const item= state.items.find((item)=> item._id===action.payload._id)

			if(item){
				item.qty += 1;
			}else{
				state.items.push({...action.payload, qty: 1})
			}
		},

		removeFromCart: (state, action)=>{
			state.items= state.items.filter((item)=> item._id!== action.payload)
		},

		increaseQty: (state, action)=>{
			const item= state.items.find((item)=> item._id=== action.payload._id)
			 if(item) item.qty+=1
			//if(item) item.qty= action.payload.qty
		},

		clearCart:(state, action)=>{
			state.items=[]
		}
	}
})

export const {addToCart, removeFromCart, updateQty, clearCart} = cartSlice.actions
export default cartSlice.reducer