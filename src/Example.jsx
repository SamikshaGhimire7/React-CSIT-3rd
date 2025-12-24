import { useState , useEffect } from "react"

function Example()
{
  const[date, setData] = useState(null)
  useEffect(()=>{
     fetch(('https://jsonplaceholder.typicode.com/todos/1'))
      .then(response => response.json())
      .then(json => console.log(json))
  

 })
  return(
    <>

    </>
  )}
export default Example