import React, { useState } from 'react'
import { useEffect } from 'react'

const App = () => {

// const [num, setNum] = useState(0);
// const [num2, setNum2] = useState(100);

// useEffect(() => {
//   console.log("useEffect called");
// }, [num])

const [a, setA] = useState(0)
const [b, setB] = useState(0)

function aChanging() {
  console.log("A value is change")
}

function bChanging() {
  console.log("B value is change")
}

useEffect(function() {
  console.log("useEffect called");
}, [a])

useEffect(function() {
  console.log("useEffect called");
}, [b])

  return (
    <div>
      {/* <h1>num is {num}</h1>
      <h1>num2 is {num2}</h1>
      <button onMouseEnter={() => { 
        setNum(num + 1)
        }}
        onMouseLeave={()=> {
          setNum2(num2 + 10)
        }}
        >Hover</button> */}
    <h1>A is {a}</h1>
    <h2>B is {b}</h2>
    <button onClick={() => {setA(a + 1)}}>A button</button>
    <button onClick={() => {setB(b - 1)}}>B button</button>

    </div>
  )
}

export default App
