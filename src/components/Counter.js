import React, { useEffect } from "react";
import { useState } from "react";


export default function Counter(){
    // let [value,setValue]=useState(0);
    useEffect(()=>{
       console.log("Page Loaded");

    },[])
    return(
        <>
        <span >
        <button onClick={()=>{setValue(value-1)}}>-</button>
        <p>{value}</p>
        <button onClick={()=>{setValue(value+1)}}>+</button>
        </span>
     <h1>Hello wolrd</h1>

        </>
    )
}