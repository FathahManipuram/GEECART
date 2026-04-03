import Product from "../models/Product.js"


export const checkoutService= async(productIds)=>{
	await Product.updateMany(
		{ _id: {$in: productIds}},
		{isSold: true}
	)
}