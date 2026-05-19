import { useState } from "react"

const DropDown=()=>{
    const[toggle,setToggle] =useState(false)
    return(
        <div>
            <h1>Drop-Down Task</h1>
            <button onClick={()=>setToggle(!toggle)}>{toggle?"hide":"SHow"}</button>
    
         {toggle && <p><mark>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Architecto, fugit! Ullam incidunt repellat deserunt, exercitationem saepe asperiores nobis beatae corporis eius qui eaque. Placeat ipsum omnis sed alias odit totam.</mark></p>}
            

        </div>
    )
}

export default DropDown