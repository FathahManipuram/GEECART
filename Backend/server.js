import 'dotenv/config'
import express from 'express';
import cors from 'cors'
import productRoutes from './src/routes/productRoutes.js'
import connectDB from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js'
import { errorHandler } from './src/middleware/errorMiddleware.js';


const app= express()
connectDB()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)

app.get("/", (req, res)=> {
	res.send("loading..")
})
app.use(errorHandler)
app.listen(process.env.PORT, ()=>{
	console.log("server is running in port", process.env.PORT)
})