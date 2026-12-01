import React from 'react'
import Product from './Product'
const Shopping = () => {
  return (
    <div>
        <h1>Shopping Application</h1>
         <Product item="Watch" price={4500}/>
         <Product item="Shirt" price={1500}/>
        <Product item="Headphones" price={9000}/>

    </div>
  )
}

export default Shopping