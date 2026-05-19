import React, { useState } from 'react'

function Controlled2() {
    const [formData,setFormdata] =useState({
        username:"",
        email:"",
        password:""
    })
    const handleChange=(e)=>{
        let{name,value}=e.target
        setFormdata({...formData,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        console.log(formData);
        
        
        
    }
    
  return (
    <div>
        <h1 className='text-center text-3xl font-extrabold mt-5'></h1>
        <form onSubmit={handleSubmit}>
            <input type="text" className='border' placeholder='"User Name'name='username' value={formData.username} onChange={handleChange}></input>
            <br />
            <input type="text" className='border' placeholder='"Enter Email' name='email' value={formData.email} onChange={handleChange}></input>
            <br />
             <input type="text" className='border' placeholder='"Enter password' name='password' value={formData.password} onChange={handleChange}></input>
            <br />
             <button className='bg-yellow-300 px-2 mt-2'>Submit</button>
        </form>
    </div>
  )
}

export default Controlled2