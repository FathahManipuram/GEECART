import { loginService, registerService } from "../services/authService.js"


export const loginUser= async (req, res, next)=>{
	try{
		const data= await loginService(req.body)
		res.json(data)
		console.log("logined")
	}catch(error){
		next(error)
	}
}


export const registerUser = async (req, res, next)=>{
try{
	const data= await registerService(req.body)
	console.log("Registered successfully. data", data)
	res.status(201).json({
		message: "Registered successfully",
		...data})
}catch(error){
	next(error)
}
}