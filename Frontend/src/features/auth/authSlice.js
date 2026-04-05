import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginAPI, registerAPI } from "./authAPI";



//login
export const loginUser= createAsyncThunk(
	"auth/login",
	async (data, thunkAPI)=>{
try{
const res= await loginAPI(data)
console.log("created")
return res.data;
}catch(err){
	return thunkAPI.rejectWithValue(err.response?.data?.message||err.message)
}
	}
)


//register
export const registerUser= createAsyncThunk(
	"auth/register",
	async(data, thunkAPI)=>{
		try{
			const res= await registerAPI(data);
			console.log(res.data)
			return res.data
		}catch(err){
			return thunkAPI.rejectWithValue(err.response?.data?.message || err.message)
		}
	}
)



const authSlice= createSlice({
	name: "auth",
	initialState: {
		user: null,
		token: localStorage.getItem("token") || null,
		loading: false,
		error: null
	},
	reducers:{
		logout:(state)=>{
			state.user=null;
			state.token= null;
			localStorage.removeItem("token");
		}
	},
	extraReducers:(builder)=>{
		builder
//login

		.addCase(loginUser.pending,(state)=>{
			state.loading= true;
			state.error= null
		})
		.addCase(loginUser.fulfilled,(state, action)=>{
			state.loading= false,
			state.user= action.payload.user,
			state.token= action.payload.token,
			localStorage.setItem("token", action.payload.token)
		})
		.addCase(loginUser.rejected,(state, action)=>{
			state.loading= false,
			state.error= action.payload
		})

		//register
		.addCase(registerUser.pending, (state)=>{
			state.loading= true;
			state.error= null
		})
		.addCase(registerUser.fulfilled, (state, action)=>{
			state.loading= false;
			state.user= action.payload.user;
			state.token= action.payload.token;
			localStorage.setItem("token", action.payload.token)
		})
		.addCase(registerUser.rejected, (state, action)=>{
			state.loading= false;
			state.error= action.payload
		})

	}

})


export const {logout}= authSlice.actions;
export default authSlice.reducer;