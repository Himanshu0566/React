import React, { useEffect, useRef, useState } from 'react'

export const LifeCycleFBC = () => {
    const [count, setCount] = useState(0)
    const initialRender = useRef(true)
    useEffect(() => {
        console.log("render");

    })
    useEffect(() => {
        console.log("Componant Mounted");
        let intervalId = setInterval(() => {
            console.log("Api Call");
        }, 2000)
        return () => {
            console.log("Componant Unmounted");
            clearInterval(intervalId)
        }
    }, [])
    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false;
            return;
        }
        console.log("Componant Update");

    }, [count])
    return (
        <div>

            <h2>Life Cycle FBC</h2>
            <button onClick={() => setCount(count + 1)}>increment</button>
        </div>
    )
}

