// import React from 'react'

// const App = () => {
//   let count=1;
//   function increase()
//   {
//     count++;
//     console.log(count);
//   }
//   return (

//     <div>
//       <h1>Count: {count}</h1>
//       <button onclick={increase}>Increment+</button>
//     </div>
//   )
// }

// export default App




// import React from 'react'

// const App = () => {
//   let [branch,setBranch]=useState("Kochi")
//   console.log("hi");
  
//   function change()
//   {
//     setBranch("Some where...")
//   }
//   return (

//     <div>
//       <h1>Branch: {branch}</h1>
//       <button onclick={increase}>Change branch</button>
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import Task1 from './stateTasks/Task1'

// const App = () => {
//   // console.log("hi");
  
//   return (
//     <div>
//       <Task1/>
      
//     </div>
//   )
// }

// export default App


// import React from 'react'
// import StateTask2 from './stateTasks/stateTask2'
// const App = () => {
//   // console.log("hi");
  
//   return (
//     <div>
//       <StateTask2/>
      
//     </div>
//   )
// }

// export default App



import React from 'react'
// import Task4 from './stateTasks/Task4'
import Shopping from './stateTasks/Shopping'
const App = () => {
  // console.log("hi");
  
  return (
    <div>
      {/* <Task4/> */}
      <Shopping/>
      
    </div>
  )
}

export default App