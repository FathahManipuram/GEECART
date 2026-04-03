import { loginService, registerService } from "../services/authService.js"


export const loginUser= async (req, res, next)=>{
	try{
		const data= await loginService(req.body)
		res.json(data)
	}catch(error){
		next(error)
	}
}


export const registerUser = async (req, res, next)=>{
try{
	const data= await registerService(req.body)
	res.status(201).json(data)
}catch(error){
	next(error)
}
}