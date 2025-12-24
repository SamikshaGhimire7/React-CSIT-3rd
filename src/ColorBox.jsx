import { useState } from "react"

function ColorBox()
{
  const[color,setColor] = useState("Beige")
  return(
    <>
    <body style={{
      background: color
    }}/>
    <button onClick={ ()=>setColor("pink")}>Pink</button>
    <button onClick={()=>setColor("coral")}>Coral</button>
    <button onClick={()=>setColor("lavender")}>lavender</button>
    </>
  )
}
export default ColorBox
