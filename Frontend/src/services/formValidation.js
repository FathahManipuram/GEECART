import * as yup from 'yup'

export const loginSchema= yup.object({
	email: yup.string().required("Email is required"),
	password: yup.string().required("Password is required")
})


export const registerSchema= yup.object({
	name: yup.string().required("Name is required").min(5, "Minimum characters are 5"),
	email: yup.string().required("Email is required"),
	password: yup.string().required("Password is required").min(6, "Minimum characters are 6 "),
	confirmPassword: yup.string().oneOf([yup.ref("password")], "Password must match").required("Confirm your password")
})

export const sellSchema= yup.object({
	title: yup.string().required("Title is mandatory").min(6, "Minimum characters are 6"),
	price: yup.number().typeError("Price must be a number").required("Price is required").min(1, "Minimum price is 1"),
	category: yup.string().required("Category is required"),
	description: yup.string().required("Description is required").min(10, "Minimum characters are 10"),
})