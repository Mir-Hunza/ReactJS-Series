import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className='parent'>

    <Card user='Sarthak' age='24' img='https://images.unsplash.com/photo-1580873238371-e14daea0fc82?q=80&w=581&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    <Card user='Aman' age='25' img='https://plus.unsplash.com/premium_photo-1670435604109-abe39839d9d0?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    <Card user='Ashar' age='27' img='https://plus.unsplash.com/premium_photo-1670512318456-5c70baf89c22?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    <Card user='Rahul' age='26' img='https://plus.unsplash.com/premium_photo-1669868822136-0d27a66b6806?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'/>
    </div>
  )
}

export default App
