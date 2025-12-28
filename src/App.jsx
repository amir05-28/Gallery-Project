import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'

const App = () => {

  const [userData, setUserData] = useState([])
  const [index, setIndex] = useState(1)


  const getData =async ()=>{
    const response=await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=12`)

    setUserData(response.data)
  }


  useEffect(function (){
    getData()
  },[index])


  let printUserData=<h3 className='text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold '>Loding....</h3>

  if(userData.length>0){
    printUserData=userData.map(function(elem,idx){
      return <div key={idx}>
        <Card elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      {/* <h1 className='fixed bg-red-500 text-6xl'>{index}</h1> */}
      <div className='flex h-[82%] flex-wrap gap-6 p-5'>
        {printUserData}
      </div>
      
      <div className='flex gap-6 justify-center items-center p-4'>
        <button 
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-bold'
          onClick={()=>{
          
            if(index>1){
              setIndex(index-1)
              setUserData([])
            }
          }}
        >
            Prev
        </button>
        <h3>Page {index}</h3>
        <button 
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-bold'
          onClick={()=>{
            setUserData([])
            setIndex(index+1)
          }}
        >
            Next
        </button>
      </div>

    </div>
  )
}

export default App
