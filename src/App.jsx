import React, { useEffect, useState } from "react";

function Window_Size() {
  const [height, setHeight] = useState(window.innerHeight);
   const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
  const handleResize = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };

  window.addEventListener("resize", handleResize);

  return () => window.removeEventListener("resize", handleResize);
}, []);


  return (
    <div >
      <h2>Window_Size: {window.innerHeight}, {window.innerWidth}</h2>
      
    </div>
  );
}

export default Window_Size;
