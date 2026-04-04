import * as yup from 'yup'

export const loginSchema= yup.object({
	email: yup.string().required("Email is required"),
	password: yup.string().required("Password is required")
})


export const registerSchema= yup.object({
	name: yup.string().required("Name is required").min(5, "Minimum characters are 5"),
	email: yup.string().required("Email is required"),
	password: yup.string().required("Password is required").min(6, "Minimum characters are 6 ")
})