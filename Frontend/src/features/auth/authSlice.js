import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginAPI, registerAPI } from "./authAPI";



//login
export const loginUser= createAsyncThunk(
	"auth/login",
	async (data, thunkAPI)=>{
try{
const res= await loginAPI(data)
return res.data;
}catch(err){
	return thunkAPI.rejectWithValue(err.response.data.message)
}
	}
)


//register
export const registerUser= createAsyncThunk(
	"auth/register",
	async(data, thunkAPI)=>{
		try{
			const res= await registerAPI(data);
			return res.data
		}catch(err){
			return thunkAPI.rejectWithValue(err.response.data.message)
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
			state.user=null,
			state.token= null,
			localStorage.removeItem("token");
		}
	},
	extraReducers:(builder)=>{
		builder
//login

		.addCase(loginUser.pending,(state)=>{
			state.loading= true;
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
		.addCase(registerUser.pending, (state, action)=>{
			state.user= action.payload.user;
			state.token= action.payload.token;
			localStorage.setItem("token", action.payload.token)
		})

	}

})


export const {logout}= authSlice.actions;
export default authSlice.reducer;