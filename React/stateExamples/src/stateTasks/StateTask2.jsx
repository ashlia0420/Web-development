import React, { useState } from 'react'

const StateTask2 = () => {
    let [hobbies,setHobbies]=useState(["singing","dancing","sleeping"]);
    console.log("hello");
    
    function handle()
    {
        setHobbies([...hobbies,"jogging"]);
    }
    console.log(hobbies);
    
  return (
    <div>
        {hobbies.map((ele)=>{
            return(
                
                    <ul>
                    <li>{ele}</li>
                </ul>
               
                
            )
        })}

        <button onClick={handle}><address></address> hobbies</button>
    </div>
  )
}

export default StateTask2