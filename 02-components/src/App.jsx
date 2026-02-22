import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'

const App = () => {

  const user = 'Mir'
  const age = 89
  
  return (
    <div>
      <Navbar />
      <div className="card">
        <h1>Mir hunza</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus, repudiandae!</p>
        <h2>I {user} am {age} years old</h2>
      </div>
      <Card />
    </div>
  )
}

export default App
