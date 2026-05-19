import React from 'react'
import { useContext } from 'react'
import { myContextStore } from './Context'
const ChildA2 = () => {
    // let val =useContext(myContextStore)
    // console.log(val);
    let {setLoggedIn,isLoggedIn}= useContext(myContextStore)
    
  return (
    <div><h1>
        Child 2 contyext
        <button onClick={()=> setLoggedIn(!isLoggedIn)}>
            {isLoggedIn?"isLoggedIn":"notLoggedIn"}
        </button>
        </h1></div>
  )
}

export default ChildA2