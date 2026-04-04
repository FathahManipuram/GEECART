import {Router} from 'express'
import { createProduct, deleteProduct, getProducts, updateProduct } from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
import upload from '../middleware/uploadMiddleware.js';


const router= Router();

//Create
router.post("/", protect, upload.single("image"), createProduct)

//Get
router.get("/", getProducts)

//Update
router.put("/:id", protect, updateProduct)

//Delete
router.delete("/:id", protect, deleteProduct)


export default router

