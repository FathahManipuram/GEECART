
import mongoose from 'mongoose'

const productSchema= new mongoose.Schema({
	title: String,
	price: Number,
	category: String,
	image: {
		type: String,
		required: true
	},
	isSold: {
		type: Boolean,
		default: false
	}
},
{timestamps: true}
)

export default mongoose.model("Product", productSchema)