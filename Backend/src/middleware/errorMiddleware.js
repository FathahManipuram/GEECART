// import { showError } from "../../../Frontend/src/util"


export const errorHandler= (err, req, res, next)=>{
	// showError(err.message)
	console.log(err.message)
	res.status(500).json({message: err.message||"Server Error"})
}