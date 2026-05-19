import React, { useState } from "react";
import CreateUser from "./CreateUser";
import AllUsers from "./AllUsers";
import { Toaster } from "react-hot-toast";
import { Link, NavLink } from "react-router-dom";

const Dashboard = () => {};
//     const [currentTab,setCurrentTab]=useState("createEmp")
//   return (
//     <main className='h-screen w-full flex'>
//       <Toaster/>
//         <aside className='h-full w-3/12 bg-violet-600 text-white'  >
//         <h3 className='font-extrabold text-center p-2'> Dashboard</h3>
//          <NavLink to="/"
//          className={({isActive})=>{
//           return ` ${isActive? "bg-white text-black":"text-white"} px-3 py-1 m-1 rounded font-semibold transition delay-75 duration-300 ease-in-out cursorpointer`}
//         </NavLink> `
//          }}

//          >

//         <div
//         onClick={()=>setCurrentTab("createEmp")}
//         className={ `${currentTab==="createEmp"&& "}text-[10px]
//         <NavLink to="/all-emp">
//         <div
//         onClick={()=>setCurrentTab("allEmp")}
//         className={`${currentTab === "allEmp" && "bg-white text-black"}text-[10px] px-3 py-1 m-1 rounded font-semibold transition delay-75 duration-300 ease-in-out cursor-pointer`}>All Employee</div>
//         </NavLink>
//         </aside>
//         <section className='h-full flex-1 bg-white overflow-auto'>
//         {currentTab==="createEmp"&&<CreateUser/>}
//         {currentTab==="allEmp" && <AllUsers/>}
//         </section>
//     </main>
//   )
//}

export default Dashboard;
