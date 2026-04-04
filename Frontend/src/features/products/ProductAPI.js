import API from '../../services/axios'


export const fetchProductsAPI=()=> API.get("/products");
export const createProductAPI= ()=> API.post("/products", data)