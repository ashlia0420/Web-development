import React from 'react'

const Product = (x) => {
    console.log(x);
    
    let [quantity,setQuantity]=useState(1)
    // console.log(quantity);
    
    // function increment()
    // {
    //     setQuantity(quantity+1)
    // }

  return (
    <div>
        <p>Item: {x.item}</p>
        <p>Price: {x.price}</p>
        {/* <p>Quantity: {quantity*x.price}</p> */}
        {/* <button onClick={increment}>+</button> */}
        {/* <button onClick={decrement}>-</button> */}

        <hr />

    </div>
  )
}

export default Product