// import React, { useRef } from 'react'

// const App = () => {
  
//   let myRef=useRef(null);

//   function handle(){
//     console.log(myRef)
//     console.log(myRef.current);
//     myRef.current.focus()
    
//   }


//   return (
//     <div>
//       <input ref={myRef} type="text" />
//       <button onClick={handle}>click</button>
//     </div>
//   )
// }

// export default App



import React, { useRef } from 'react'
import dummy from '/src/sample.mp4'
const App = () => {
  let videoRef=useRef(null)

  function handleplay(){
    console.log(videoRef);
    console.log(videoRef.current); //video(value)
    videoRef.current.play()
  }

   function handlepause(){
    console.log(videoRef);
    console.log(videoRef.current); //video(value)
    videoRef.current.play()
  }

  return (
    <div>
      <video style={{width:"300px",display:'block'}} ref={videoRef} src={dummy}></video>
      <button onClick={handleplay}>Play</button>
      <button onClick={handlepause}>Pause</button>

    </div>
  )
}

export default App