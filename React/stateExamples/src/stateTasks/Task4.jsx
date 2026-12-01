import React, { useState } from 'react'

const Task4 = () => {
    let [mode,setMode]=useState(true)
    function handle()
    {
        setMode(!mode)
    }
    let x={
        backgroundColor:mode?"black":"white",
        color:mode?"white":"black",
        height: "100vh",
        padding: "50px",
        textAlign:"center"
    }
  return (
    <div style={x}>
        <h1>{mode?"Dark":"Light"}</h1>
        <button onClick={handle}>{mode?"Switch to Light Mode":"Switch to Dark Mode"}</button>
        {/* <button onClick={handle}>Switch to {mode?"Light":"Dark"} mode</button> */}

    </div>
  )
}

export default Task4