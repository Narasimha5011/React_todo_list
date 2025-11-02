import React, { useEffect, useRef, useState } from 'react'
import Counter from './counter'

 const App = () => {
  // const [name,setName]=useState("")
  // const [data,setData]=useState<any>([])

  // const handleChange=(e:any)=>{
  //   setName(e.target.value)

  // }

  // const handleSubmit=(e:any)=>{
  //   e.preventDefault()
  //   if (name.trim() === "") return;
  //   setData([...data,name])
  //   setName("")
  // }

  const myref=useRef<any>(null)


  useEffect(()=>{
    myref.current?.focus()
  },[])


  return (
    // <form onSubmit={handleSubmit}>
    //   {/* <h1>{name}</h1> */}
    //   <input type="text" value={name} onChange={handleChange}/>
    //   <button type='submit'>Submit</button>
    //   <div>
    //     <ul>
    //       {data.map((name:any,index:any)=>(
    //         <li key={index}>{name}</li>
    //       ))}
    //     </ul>
    //   </div>
    // </form>

    // <div>
    //   <input type="text" ref={myref} />
    // </div>
<div>
    <Counter/>
    </div>

  )
}


export default App



