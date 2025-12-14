import React from 'react'
import ProductCard from './components/ProductCard'
import Cart from './components/Cart'
import ProductSlider from './components/ProductSlider'

const App = () => {
  return (
    <div>
      <ProductCard/>
      {/* <ProductSlider/> */}
      <h1 className='text-center'>Cart List</h1>
      <Cart/>
    </div>
  )
}

export default App