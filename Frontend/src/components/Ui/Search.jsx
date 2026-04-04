import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { getQueryProducts } from '../../../../Backend/src/controllers/productController'

const Search = () => {
	const [search, setSearch]= useState("")
	const dispatch= useDispatch()
  return (
	<div>
	  <input type="text" placeholder='Search...' onChange={(e)=> setSearch(e.target.value)} />
	  <button onClick={()=>dispatch(getQueryProducts(search))}>Search</button>
	</div>
  )
}

export default Search
