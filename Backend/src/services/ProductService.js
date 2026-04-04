import Product from "../models/Product.js"

//Create
export const createProductService = async (data, userId)=>{
	return await Product.create({...data, user: userId})
}

//Get all
export const getProductService= async ()=>{
	return await Product.find({isSold: false})
}


//Update
export const updateProductService= async (productId, userId, data)=>{
	const product= await Product.findById(productId)

	if(!product) throw new Error("Product not found")

	if(product.user.toString() !== userId) throw new Error("Not authorized")

	const updatedProduct= await Product.findByIdAndUpdate(productId, data,{new: true})

	return updatedProduct;
}


//Delete
export const deleteProductService = async(productId, userId)=>{
	const product= await Product.findById(productId)

	if(!product) throw new Error("Product not found")

	if(product.user.toString() !==userId){
		throw new Error("Not Authorized")
	}

	await product.deleteOne();
	return {message: "Product deleted successfully"}

}


//filter/search
export const getQueryProductService= async(filters)=>{
	const {search, category}= filters
	let query= {isSold: false}

	if(search){
		query.title= {$regex: search, options:"i"}
	}

	if(category){
		query.category= category
	}

	return await Product.find(query)
}
