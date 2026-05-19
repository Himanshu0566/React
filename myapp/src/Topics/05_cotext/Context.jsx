import React, { useState } from 'react'
import { createContext } from 'react'
export const myContextStore=createContext()

const Context = (props) => {
    console.log(props);
    const [isLoggedIn,setLoggedIn]=useState(false)
    let data1=10
    let data2="HWllo Bby"

    
  return (
    <div>Context
        <myContextStore.Provider value={data1,data2,isLoggedIn,setLoggedIn}>
            {props.children}
        </myContextStore.Provider>
    </div>

  )
}

export default Context