import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { loginUser } from '../features/auth/authSlice'
import {yupResolver} from '@hookform/resolvers/yup'
import { loginSchema } from '../services/formValidation'


const Login = () => {
	const {register, handleSubmit, formState:{errors}}= useForm({
		resolver: yupResolver(loginSchema)
	})
	const dispatch= useDispatch()

	const onSubmit=()=>{
		dispatch(loginUser(data))
	}

  return (
	<form onSubmit={handleSubmit(onSubmit)}>
		<input 
		{...register("email")}
		placeholder='Email'
		 />
		 <p>{errors.email?.message}</p>

		 <input 
		 {...register("password")}
		 placeholder='Password'
		 />
		 <p>{errors.password?.message}</p>
		 <button type='submit'>Login</button>
	</form>
  )
}

export default Login
