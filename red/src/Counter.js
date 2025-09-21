import React, { useState } from 'react'

const Counter = () => {
    const[count,setCount]=useState(0)
  return (
    <div>
      <center>
         <button onClick={()=>setCount(count-1)}>decrement</button>
        <h1>{count}</h1>
        <button onClick={()=>setCount(count+1)}>increment</button>
      </center>
    </div>
  )
}

export default Counter
