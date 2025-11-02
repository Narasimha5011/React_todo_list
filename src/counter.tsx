import React, { useState } from 'react'

export const Counter = () => {

  const [name,setName]=useState<any>([
    {brand:"abcd",model:"xyz"},
    {brand:"qwer",model:"tyu"}
  ])

  const [newName,setNewName]=useState<any>("")

  const handlecange=(e:any)=>{
    // e.target.value();
    setNewName(e.targer.value())
  }  

  const handleSubmit =(e:any)=>{
    e.preventDefault()
                  console.log(newName)

    // name.map((item:any)=>{
    //   console.log(item.brand,item.model)
      
    

  } 
   return (
    <div>
      <form onSubmit={handleSubmit}>

        <input type='text'  placeholder='enter any text' onChange={handlecange}/>
        <button type='submit'>submit</button>
      </form>
    </div>
  )
}

export default Counter
