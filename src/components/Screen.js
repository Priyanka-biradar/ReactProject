import React, { useState, useEffect } from "react";

function Screen() {
  const [screenWidth, setScreenWidth] = useState(0);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    
    return()=>{
        window.removeEventListener("resize", handleResize);
    }

          
  },screenWidth);

function handleResize(){
      setScreenWidth(window.innerWidth);


  }
  
   
  return (
    <div>
      <h1>Current Screen Width:{screenWidth}px</h1>
    </div>
  );

}

export default Screen;
