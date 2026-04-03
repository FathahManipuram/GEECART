import {Router} from 'express'
import { createProduct, deleteProduct, getProducts, updateProduct } from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';


const router= Router();

//Create
router.post("/", protect, createProduct)

//Get
router.get("/", getProducts)

//Update
router.put("/:id", protect, updateProduct)

//Delete
router.delete("/:id", protect, deleteProduct)


export default router