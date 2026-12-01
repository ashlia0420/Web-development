import React, { useState } from 'react'

const Task3 = () => {

    let [show,setShow]=useState(false)
    function handle()
    {
        setShow(!show)
    }
  return (
    <div>
        <input type={show?"text":"password"} />
        <button onClick={handle}>{show?"hide":"show"}</button>
    </div>
  )
}

export default Task3