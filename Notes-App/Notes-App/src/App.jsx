import React, { useState } from 'react'

function App() {
const [first, setfirst] = useState('')

const [details,setdetails] = useState('')
const [notes,setnotes] = useState([])
  const handler=(e)=>{
e.preventDefault();
const copynotes=[...notes]
copynotes.push({first,details})
setnotes(copynotes)


setfirst('')
setdetails('')

  }
  return (
   <div className=' h-scroll  bg-black text-white'>
    <form className='flex  justify-between items-start p-10  flex-col gap-4' onSubmit={(e)=>{
      handler(e)
      
    }}>
    
      <input 
      type="text" value={first}
       placeholder='Enter Notes Heading'
        className='px-5 w-full py-2 font-medium border-2 outline-none rounded' onChange={(e)=>{
          setfirst(e.target.value)
        }} >
       </input>
      <textarea
       type="text" value={details}
        placeholder='Write Details/Notes' 
        className='px-5 w-full h-20 py-2 font-medium border-2 outline-none rounded' onChange={(e)=>{
          setdetails(e.target.value)
        }} >
     </textarea>
     <button className='bg-white font-medium text-black px-5 py-2 w-full'>ADD NOTE</button>
      
   
  
    </form>
    <div className=' h-full lg:1/2 p-10'>
    <h1 className='text-xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap  items-start gap-5 mt-5 h-full overflow-hidden' >
      {notes.map(function(elem,i){
        return <div key={i} className="h-64 w-48 rounded-2xl bg-cover overflow-auto relative py-8 px-3 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">

         <h3 className='text-black leading-tight font-bold   p-3.5 break-words '> {elem.first}</h3>
         <p className='text-gray-900 leading-tight mt-0 break-words p-4 '>{elem.details}</p>
         <button className='bg-red-500 w-25 fon text-white px-3 py-1 rounded absolute bottom-4 right-12' onClick={()=>{
          const copynotes=[...notes]
          copynotes.splice(i,1)
          setnotes(copynotes)
         }}>Delete</button>
        </div>
      
        
      })}
      </div>
    </div>
       </div>

  )
}

export default App
