import { yupResolver } from '@hookform/resolvers/yup'
import React from 'react'
import { useForm } from 'react-hook-form'
import { sellSchema } from '../services/formValidation'
import { useDispatch } from 'react-redux'
import { createProduct } from '../features/products/productSlice'

const Sell = () => {
	const dispatch= useDispatch()
	const {register, handleSubmit, formState:{errors}}= useForm({
		resolver: yupResolver(sellSchema)
	})

	const onSubmit=(data)=>{
		const formData= new FormData()
		Object.keys(data).forEach((key)=>{
			if(key==="image" && data[key][0]){
				formData.append(key, data[key][0])
			}else{
				formData.append(key, data[key])
			}
			
		})
		dispatch(createProduct(formData))
	} 

  return (
	<div>
	  <form onSubmit={handleSubmit(onSubmit)}>
		<input {...register("title")} placeholder='Title' />
		<p>{errors.title?.message}</p>
		<input {...register("category")} placeholder='Category' />
		<p>{errors.category?.message}</p>
		<input {...register("price")} placeholder='Price' />
		<p>{errors.price?.message}</p>
		<input type="file" accept='image/jpeg, image/jpg' {...register("image")} />
		<input {...register("description")} placeholder='Description' />
		<p>{errors.description?.message}</p>

		<button type='submit'>Submit</button>
		

	  </form>
	</div>
  )
}

export default Sell
