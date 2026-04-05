import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../features/auth/authSlice'
import {yupResolver} from '@hookform/resolvers/yup'
import { loginSchema } from '../services/formValidation'
import {Link, useNavigate } from 'react-router-dom'
import { showError, showSuccess } from '../util'

const Login = () => {
	const navigate= useNavigate()
	const {register, handleSubmit, formState:{errors}}= useForm({
		resolver: yupResolver(loginSchema)
	})
	const dispatch= useDispatch()
	const {loading, error}= useSelector((state)=> state.auth)

	const onSubmit= async (data)=>{
		console.log(data)
		const res= await dispatch(loginUser(data))
		if(res.meta.requestStatus==="fulfilled"){
			showSuccess("Login successfully")
			navigate("/")
		}else{
			showError(res.payload)
		}
	}

  return (
<div className="min-h-screen flex items-center justify-center bg-(--bg-main)">
	<form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
	<h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
					Login
	</h2>

		<input 
		{...register("email")}
		placeholder='Email'
		className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <p className="text-red-500 text-sm mt-1">{errors.email?.message}</p>

		 <input 
		 {...register("password")}
		 placeholder='Password'
		 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <p className="text-red-500 text-sm mt-1">{errors.password?.message}</p>
		 <button type='submit' className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200">{loading? "Login...": "Login"}</button>
		 {error && <p className='text-red-500'>{error}</p>}
		 <div className='border border-(--border-light) mt-8 mb-4'></div>

		   <p className="text-center text-sm">
          Don't have an account?{" "}
          <span className="cursor-pointer hover:underline">
			<Link to="/auth/register">Register</Link>
          </span>
        </p>
	</form>
	</div>
  )
}

export default Login