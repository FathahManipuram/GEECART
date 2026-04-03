import { checkoutService } from "../services/checkoutService.js"


export const checkout= async(req, res, next)=>{
	try{
		await checkoutService(req.body.productIds)
		res.json({message: "Checkout success"})
	}catch (error){
		next(error)
	}
}