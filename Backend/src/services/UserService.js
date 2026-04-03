import User from "../models/User.js"
import { comparePassword, hashPassword } from "../utils/hashPassword.js"

export class UserService{

	//signup
	async createUser({name, email, password, role="user"}){

		const userExists= await User.findOne({email})

		if(userExists){
			// return res.status(400). json({message: "User already exists"})
			throw new Error("User already exists")
		}

		const hashedPassword= await hashPassword(password)

		const user= await User.create({
			name,
			email,
			password: hashedPassword,
			role,
		})

		return user
	}


	//login

	// async validateUser(email, password){
	// 	const user= await User.findOne({email})

	// 	if(!user){
	// 		throw new Error("Invalid email or password")
	// 	}

	// 	const isMatch= await comparePassword(password, user.password)
	// 	if(!isMatch){
	// 		throw new Error("Invalid email or password")
	// 	}
	// 	return user;
	// }
}

 