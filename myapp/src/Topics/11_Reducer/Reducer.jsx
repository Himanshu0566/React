import React, { useReducer } from 'react'
let initialState=0
const reducerFunc=(prevState,action)=>{
    switch(action){
        case "incre":
            return prevState+1
        
        case "decre"
           : return prevState-1
        
        case "reset"
           : return 0
        
    }
}

function Reducer() {
    const [state,dispatch]=useReducer(reducerFunc,initialState)
  return (
    <div>
        <h1 className='text-center text-4xl'>Learn Reducer {state} </h1>
        <button className='bg-gray-300 m-3' onClick={()=>dispatch("incre")}>Increment</button>
        <button className='bg-gray-300 m-3' onClick={()=>dispatch("decre")}>Decrement</button>
        <button className='bg-gray-300 m-3' onClick={()=>dispatch("reset")}>Reset</button>
    </div>
  )
}

export default Reducer