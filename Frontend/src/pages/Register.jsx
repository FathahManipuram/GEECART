import { yupResolver } from '@hookform/resolvers/yup'
import React from 'react'
import { useForm } from 'react-hook-form'
import { registerSchema } from '../services/formValidation'
import { useDispatch } from 'react-redux'
import { registerUser } from '../features/auth/authSlice'


const Register = () => {
	const disppatch= useDispatch()
	const {register, handleSubmit, formState:{errors}}= useForm({
		resolver: yupResolver(registerSchema)
	})

	const onSubmit=()=>{
		disppatch(registerUser(data))
	}

  return (
	<form onSubmit={handleSubmit(onSubmit)}>
	  <input {...register("name")} placeholder='Username'/>
	  <p>{errors.name?.message}</p>
	  <input {...register("email")} placeholder='Email'/>
	  <p>{errors.email?.message}</p>
	  <input {...register("password")} placeholder='Password' />
	  <p>{errors.password?.message}</p>
	  <button type='submit'>Register</button>
	</form>
  )
}

export default Register
