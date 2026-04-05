import User from "../models/User.js"
import generateToken from "../utils/generateToken.js"
import { comparePassword, hashPassword } from "../utils/hashPassword.js"


export const loginService= async({email, password})=>{
const user= await User.findOne({email})

		if(!user){
			throw new Error("Invalid email or password")
		}

		const isMatch= await comparePassword(password, user.password)
		if(!isMatch){
			throw new Error("Invalid email or password")
		}

		const token= generateToken(user._id)

		return {user:{
			id: user._id,
			name: user.name,
			email: user.email,
			role: user.role
		}, token};
	
}


export const registerService = async ({name, email, password})=>{
	const userExists= await User.findOne({email})
	
			if(userExists){
				throw new Error("User already exists")
			}

			const hashedPassword= await hashPassword(password)
	
			const user= await User.create({
				name,
				email,
				password: hashedPassword,
			})
			
			const token = generateToken(user._id)
	
			return {
				user: {
					id: user._id,
					name: user.name,
					email: user.email,
					role: user.role
				},
				token
			}
}