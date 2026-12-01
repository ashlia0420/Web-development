// import React from 'react'

// const Productdetails = (x) => {
//     // console.log(x); {data:{item:"mobile",price:20000,brand:"samsung"}}
//     // console.log(x.data.price);
//     let {data:{item,price,brand}}=x
//     console.log(brand);
    

//   return (
//     <div>
//         <p>Item name: {item}</p>
//         <p>Item price: {price}</p>
//         <p>Item brand: {brand}</p>
//     </div>
//   )
// }

// export default Productdetails



import React from 'react'

const Productdetails = (x) => {
  console.log(x); {data:[]}
  let{data}=x  //destructuring
  // console.log(data);  //[{}]
  // console.log(data[0].brand);
  return (
    <div>
      <p>Item Name: {data.item}</p>
      <p>Item Price: {data.price}</p>
      <p>Item Brand: {data.brand}</p>
    </div>
  )
}

export default Productdetails