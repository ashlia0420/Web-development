// import React from 'react'
// import Productdetails from './Productdetails'

// const Productslist = (x) => {
//     let details={
//         item:"mobile",
//         price:20000,
//         brand:"Samsung"
//     }

//   return (

//     // <div>Productslist</div>
//     <div>
//         <Productdetails/>
//     </div>
//   )
// }

// export default Productslist




import React from 'react'
import Productdetails from './Productdetails'

const Productslist = (x) => {
    let details=[
      {id:1,
        item:"mobile",
        price:20000,
        brand:"Apple"
    },{id:2,
        item:"TV",
        price:20000,
        brand:"Samsung"
    },
    {id:3,
        item:"Watch",
        price:20000,
        brand:"titan"
    }

    ]

  return (

    // <div>Productslist</div>
    <div>
        <Productdetails data={details[0]}/>
        <hr />
        <Productdetails data={details[1]}/>
        <hr />
        <Productdetails data={details[2]}/>

    </div>
  )
}

export default Productslist