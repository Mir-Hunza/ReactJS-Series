import React from 'react'


const App = () => {

/*
  localStorage.setItem("name", "John"); // for any variable to set from local storage

  const name = localStorage.getItem("name"); // for any variable to get from local storage

  localStorage.removeItem("name"); // for any variable to remove from local storage

  localStorage.clear(); // to clear all local storage

  const user = JSON.stringify({ name: "John", age: 30 });
  console.log(user)

  const user1 = JSON.parse(localStorage.getItem("user"));
  console.log(user1)

*/

const user = {
  username: 'Hunza',
  age: 18,
  city: 'bhopal'
}

localStorage.setItem("user", JSON.stringify(user));

const user1 = JSON.parse(localStorage.getItem("user"));

console.log(user1)

  return (
    <div>
      <h1>{user}</h1>
      <h1>{user1}</h1>
    </div>
  )
}

export default App
