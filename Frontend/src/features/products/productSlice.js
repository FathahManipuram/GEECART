import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createProductAPI, fetchProductsAPI } from "./ProductAPI";


export const fetchProducts= createAsyncThunk(
	"products/fetch",
	async()=>{
		const res= await fetchProductsAPI()
		return res.data;
	}
)


export const createProduct= createAsyncThunk(
	"products/craete",
	async()=>{
		const res= await createProductAPI(data)
		return res.data;
	}
)

const productSlice= createSlice({
	name: "products",
	initialState:{
		items:[],
		loading: false,
		error: null
	},
	reducers:{},
	extraReducers: (builder)=>{
		builder


		.addCase(fetchProducts.pending, (state)=>{
			state.loading= true;
			state.error= null;
		})
		.addCase(fetchProducts.fulfilled, (state, action)=>{
			state.loading= false,
			state.items= action.payload
		})
		.addCase(fetchProducts.rejected, (state, action)=>{
			state.loading= false,
			state.error= action.error.message
		})


		.addCase(createProduct.pending, (state)=>{
			state.loading= true;
		})
		.addCase(createProduct.fulfilled, (state, action)=>{
			state.loading= false;
			state.items.push(action.payload)
		})
		.addCase(createProduct.rejected, (state, action)=>{
			state.loading= false,
			state.error= action.error.message
		})
	}
})


export default productSlice.reducer