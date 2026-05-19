import { useState } from "react"



function StateInFunctionBased(){
    let [count,setCount] =useState(0)

    function incre(){
        setCount((prev)=> prev+1)
        setCount((prev)=> prev+1)
        setCount((prev)=> prev+1)
    }
    function decre(){
        setCount((prev)=> prev>0 ? prev -1: 0 )
    }
  


    return (
        <div>
            <h1> Learn states in Function Based </h1>
            <h2>Counter :{count}</h2>
            <button onClick={incre}>Increment</button>
            <button onClick={decre}>Decrement</button>
            <button onClick={ ()=>setCount(0)}>Reset</button>

        </div>
    )
}
export default StateInFunctionBased