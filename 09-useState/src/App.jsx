import React, { useState } from 'react'

const App = () => {
  
  // const [num, setNum] = useState(10)
  // const [username, setUsername] = useState('Mir hunza') 
  // // const [users, setUsers] = useState([10,20,30]) 
  
  // function changeNum() {
  //   setNum(30)
  //   setUsername('Mir')
  //   // setUsers([40,50,60])
  // }

  // const [num, setNum] = useState(0)

  // function increaseNum() {
  //   setNum(num + 1)
  // }

  // function decreaseNum() {
  //   setNum(num - 1)
  // }

  // const [num, setNum] = useState({user: 'Mir', age:25})
  const [num, setNum] = useState({user: 'Mir', age:25})

  const btnClicked = () => {
    // const newNum = {...num};
    // // newNum.user = 'Aman'
    // newNum.push(99)

    // setNum(newNum)

    setNum(prev => ({...prev, age: 20}))

  }

  return (
    <div>
      {/* <h1>Value of num is {num} <br /> value of user is {username} </h1>
      <button onClick={changeNum}>Click</button> */}
    {/* <div className="counter">
    <h1>{num}</h1>
    <button onClick={increaseNum}>Increase</button>
    <button onClick={decreaseNum}>Decrease</button>
        </div> */}

        <h1>{num.user}, {num.age}</h1>
        <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
