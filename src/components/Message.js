
import React from "react";
import { useState,useEffect} from "react";

export default function Message(){
    let [msg,setMessage]=useState("");

    useEffect(()=>{
         alert("page Loaded");
    
        },[])


    function myFunction(){
      setMessage("Login sucessfull..😇😇😇")
      // setTimeout(()=>{
      //   setMessage("")
      // }, 2000)
}
    return(
        <>
        {/* <button onClick={()=>setMessage("Login sucessfull")}>Login </button> */}
          <button onClick={myFunction}>Login </button>
         <p>{msg}</p>
         
         {/* <input type="text" placeholder="enter the text" onChange={(event)=>setMessage(event.target.value)} />
         <p>The Total length of text is {msg.length} </p> */}
       
        </>
    )
}

