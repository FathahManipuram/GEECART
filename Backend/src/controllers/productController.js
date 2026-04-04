import User from "../models/User.js"
import { createProductService, deleteProductService, getProductService, getQueryProductService, updateProductService } from "../services/ProductService.js"

//Create
export const createProduct= async(req, res, next)=>{
	try{
		const imageUrl= req.file.path
		const product= await createProductService({...req.body, image: imageUrl}, req.user.id)
		res.json(product)
	} catch(error){
		next(error)
	}
}

//Get
export const getProducts= async(req, res, next)=>{
	try{
		const products= await getProductService()
		res.json(products)
	} catch (error){
		next(error)
	}

}

//update
export const updateProduct = async(req, res, next)=>{
try{
	const updated = await updateProductService(
		req.params.id,
		req.user.id,
		req.body
	);
	res.json(updated)
}catch(error){
	next(error)
}
}


//Delete
export const deleteProduct= async(req, res, next)=>{
	try{
		const result= await deleteProductService(
			req.params.id,
			req.user.id
		);
		res.json(result)
	}catch(error){
		next(error)
	}
}



//search/filter
export const getQueryProducts= async(req, res, next)=>{
	try{
		const {search, category}=req.body
		const products= await getQueryProductService({search, category})
		res.status(200).json(products)
	}catch(error){
		next(error)
	}
}