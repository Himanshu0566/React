import React, { useEffect, useState } from 'react'

const Fetch1 = () => {
    const [loading,setLoading]=useState(false);
    const [todos,setTodods] =useState([])
    async function getData() {
        setLoading(true)
  try {
    let resp = await fetch("https://dummyjson.com/todos");
    let data = await resp.json();
    console.log(data);
    setTodods(data.todos)
    setLoading(false)
  } catch (err) {
    console.log(err);
    setLoading(false)
  }
  
}
useEffect(()=>{
    getData();
  },[])
  if(loading){
    return (
        <Loader></Loader>
    )
  }
  return (
    <div>

        <h1>All Todos</h1>
        {todos.map((ele)=>{
            return (
                <div key={ele.id}>
                    <h4>Todo:</h4>
                    <p>{ele.todo}</p>
                     </div>
            )        })}

    </div>
  )
}
export default Fetch1