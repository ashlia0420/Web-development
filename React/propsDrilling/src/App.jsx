// import { useState } from 'react'
// import India from './India'
// function App() {
//   let product="makeup kit"
//   return (
//    <India data={product}/>
//   )
// }

// export default App


import React from 'react'
import Navbar from './NavbarTask/Navbar'
const App = () => {
  let count=6
  console.log("hello");
  
  return (
    <div>
      {/* <Navbar data={count}/> */}
      <Navbar data={count}/>
    </div>
  )
}

export default App