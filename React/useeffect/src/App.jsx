import React, { useEffect, useState } from 'react'

const App = () => {
  let [data,setData]=useState([])
  useEffect(()=>{
    let promise1=fetch("https://fakestoreapi.com/users")
    promise1.then((response)=>{
      let promise2=response.json()
      promise2.then((data)=>{
        setData(data)
      })
    })
    .catch((error)=>{
      console.log(error);
      
    })
  })
  return (
    <div>
      <p>Fetching data from an api</p>
      {data.map((ele)=>{
        console.log(ele);
        return(
          <div key={ele.id}>
            <p>UserName: {ele.username}</p>
            <p>password: {ele.password}</p>
            <p>email: {ele.email}</p>
            <hr />

          </div>
        )
        
      })}
    </div>
  )
}

export default App