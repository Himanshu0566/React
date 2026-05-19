import React, { useRef } from 'react'

function Uncontrolled() {
    const emailRef=useRef(null)
    const passwordRef=useRef(null)
    const handleSubmit=(e)=>{
        e.preventDefault()
        let user={
            email:emailRef.current.value,
            password:passwordRef.current.value
        }
        console.log(user);
        
    }
  return (
    <div>
        <h1 className='text-center text-4xl'>Uncontrolled Call</h1>
        <form onSubmit={handleSubmit}>
            <input type='text'className='border' placeholder='"Enter Email' ref={emailRef}></input>
            <br />
            <input type='text'className='border' placeholder='"Enter Password' ref={passwordRef}></input>
            <br />
            <button className='px-5 bg-gray-300 mt-5'> Submit</button>
        </form>
    </div>
  )
}

export default Uncontrolled