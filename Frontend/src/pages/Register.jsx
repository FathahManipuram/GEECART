import { yupResolver } from '@hookform/resolvers/yup'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { registerSchema } from '../services/formValidation'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser } from '../features/auth/authSlice'
import {Link, useNavigate} from 'react-router-dom'
import {EyeOff, Eye} from 'lucide-react'
import { showError, showSuccess } from '../util'

const Register = () => {
	const navigate= useNavigate()
	const [showPassword, setShowPassword]= useState(false)
	const dispatch= useDispatch()
	const {loading, error}= useSelector((state)=> state.auth)
	const {register, handleSubmit, formState:{errors}}= useForm({
		resolver: yupResolver(registerSchema)
	})

	const onSubmit= async (data)=>{
		console.log(data)

		const res= await dispatch(registerUser(data))
		if(res.meta.requestStatus === "fulfilled"){
			showSuccess("Registered successfully")
			navigate("/auth/login")
		}else{
			showError(res.payload)
		}
	}

  return (
<div className="min-h-screen flex items-center justify-center bg-(--bg-main)">
	<form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md space-y-4">
	<h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
					Register
	</h2>

<div>
		<input {...register("name")} placeholder='Username'
		className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <p className="text-red-500 text-sm">{errors.name?.message}</p>
</div>

<div>
		 <input {...register("email")} placeholder='Email'
		className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <p className="text-red-500 text-sm">{errors.email?.message}</p>
</div>		 

<div>
		<div className='relative'>
		 <input type={showPassword ? "text": "password"}
		 {...register("password")}
		 placeholder='Password'
		 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <button type='button' onClick={()=> setShowPassword(!showPassword)} className='absolute top-1/2 -translate-y-1/2 text-gray-400 right-3'>{showPassword?<EyeOff size={18}/> : <Eye size={18}/>}</button>
		 </div>

		 <p className="text-red-500 text-sm">{errors.password?.message}</p>
</div>

<div>
		 <input type={showPassword ? "text": "password"}
		 {...register("confirmPassword")}
		 placeholder='Confirm password'
		 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
		 />
		 <p className="text-red-500 text-sm">{errors.confirmPassword?.message}</p>

</div>
		 <button type='submit' className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200">{loading ? "Registering...": "Register"}</button>
		 {error && <p className='text-red-500'>{error}</p>}

		 <div className='border border-(--border-light) mt-8 mb-4'></div>

		   <p className="text-center text-sm">
           Already have an account?{" "}
          <span className="cursor-pointer hover:underline">
			<Link to="/auth/login">Login</Link>
          </span>
        </p>
	</form>
	</div>
  )

}

export default Register
