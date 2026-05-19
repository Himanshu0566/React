import React, { useEffect, useState } from 'react'
import Loader from '../../CSS/Loader'

const Fetch2 = () => {
    const [loading,setLoading]=useState(false)
    const [allProducts,setAllProducts] =useState([])

    async function getData() {
        setLoading(true)
        try {
            let resp = await fetch("https://dummyjson.com/products");
            let data = await resp.json();
            console.log(data);
            setAllProducts(data.prpducts)
            setLoading(false)
            

            
        } catch (error) {
            console.log(error);
            setLoading(false)
            
            
        }
        
    }
    useEffect(()=>{
        getData()
    },[])
  return (
    <div>Fetch2
        <h1>All Products</h1>
        {loading?<Loader/>:allProducts.map((ele)=>{
            return(
                <div>
                    <img src={ele.thumbnail} alt={ele.title} />
                    <h4>{ele.title}</h4>
                    <p>{ele.discription}</p>
                </div>
            )
        })}
    </div>
  )
}

export default Fetch2