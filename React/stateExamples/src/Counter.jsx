import React from 'react'

const Counter = () => {
  let [count,setCount]=useState(0)
  console.log("hi");
  
  function increase()
  {
    setCount(count+1)
  }
  function reset()
  {
    setCount(0)
  }
  function decrease()
  {
    if(count>0)
    {
        setCount(count-1)
    }
  }
  return (

    <div>
      <h1>Count: {count}</h1>
      <button onclick={increase}>increase +1</button>
      <button onclick={reset}>reset</button>
      <button onclick={decrease}>decrease -1</button>
    </div>
  )
}

export default Counter