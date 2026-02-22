import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault();
    
    const copyTask = [...task];

    copyTask.push({title, details})

    setTask(copyTask)

    setTitle('');
    setDetails('');
  }


  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2 flex-col items-start p-10'>

          <h1 className='text-4xl font-bold'>Add Notes</h1>

        {/* pehla input for heading */}
        <input className='px-5 w-full outline-none py-2 border-2 rounded' type="text" placeholder='Enter Notes Heading' value={title} onChange={(e) => setTitle(e.target.value)} />
        
        <textarea className='px-5 w-full h-32 outline-none flex items-start flex-row border-2 rounded' type="text" placeholder='Enter Details' value={details} onChange={(e) => 
          setDetails(e.target.value)
        } />
        
        <button className='bg-white w-full outline-none text-black px-5 py-2 rounded cursor-pointer hover:bg-gray-300'>+ Add Notes</button>
        {/* <img className='h-60' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtSTJTEioqT-HFPK2x7d3K4nuIPbaO-o_zcA&s" alt="" /> */}
      </form>
      
      <div className='lg:w-1/2 lg:border-1-2 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto">
          {task.map(function(elem, idx){
            return <div key={idx} className='h-52 w-40 rounded-xl text-black p-3 bg-white '>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-3 leading-tight font-medium text-gray-800'><hr />{elem.details}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
