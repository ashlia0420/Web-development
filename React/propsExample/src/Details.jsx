// import React from 'react'

// const Details = (prop) => {
//     console.log(prop);//{mobieName: om,year:2026}

//     let {movieName,year}=prop;  //destructuring
    
//   return (
//     <div>
//         <h1>{movieName}</h1>
//         <p>{year}</p>
//     </div>
    
//   )
// }

// export default Details


import React from 'react'

const Details = (props) => {
  console.log(props)

  const { movieName, year } = props

  return (
    <div>
      <h1>{movieName}</h1>
      <p>{year}</p>
    </div>
  )
}

export default Details