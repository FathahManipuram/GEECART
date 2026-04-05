import React from 'react'
import {Link} from 'react-router-dom'

const Navbar = () => {
  return (
	<div className='bg-gray-900 text-white px-6 py-3 flex justify-between'>
	  <h1 className='font-bold text-xl'>GEECART</h1>
	  <div className='flex gap-4'>
		<Link>Home</Link>
		<Link>Sell</Link>
		<Link>Cart</Link>

	  </div>
	</div>
  )
}

export default Navbar
