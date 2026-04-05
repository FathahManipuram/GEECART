import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { checkoutAPI } from "./checkoutAPI";


export const checkout= createAsyncThunk(
	"checkout/do",
	async(data)=>{
		res= await checkoutAPI(data)
		return res.data
	}
)

const checkoutSlice= createSlice({
	name: "checkout",
	initialState: {
		status: null,
		error: null
	},
	extraReducers:(builder)=>{
		builder

		.addCase(checkout.pending, (state)=>{
			state.status= "progress";
		})
		.addCase(checkout.fulfilled, (state, action)=> {
			state.status="success"
		})
		.addCase(checkout.rejected,(state)=>{
			state.error= action.error.message
		})
	}

})

export default checkoutSlice.reducer
