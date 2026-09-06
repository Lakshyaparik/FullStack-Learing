import { useCallback, useState } from "react"
import My from "./My.jsx"
import New from "./New.jsx"

function App() {//component

  let [count,setCount]=useState(0)

  function hello(){
    console.log('hello'); 
  }

  const hello2 = useCallback(()=>{
    console.log('hello2');
  },[])

  //if we want to stable the refrence of fun we have to use useCallback hook
  return (
    <>
    <h1>{count}</h1>
    <button onClick={()=>{{setCount(count+1)}}}>Parent Component</button>
    <br />
    <br />
    <My hello={hello} />
     {/* every time component re renders the hello fun reference will change and pass new reference to child component and child component will re render even if we don't want to re render the child component. */}
     <br />
     <br />
     <New hello2={hello2} />
    </>
  )
}

export default App
