import React, { useState } from 'react'

const Task1 = () => {
    let [details,setDetails]=useState({student:"Rajesh",isActive: "true",isOnline:"false"})
    // console.log(details);

    function handle(){
        setDetails({...details,student:"Edwin"})
    }
    
  return (
    <div>
        <p>Student Name: {details.student}</p>
        <p>isActive: {details.isActive}</p>
        <p>HasAttendance: {details.isOnline}</p>
        <button onClick={handle}>Change Name</button>

    </div>
  )
}

export default Task1