import { useState } from "react";
import "./App.css";
function App() {
  let [bg,setBg] = useState(null)
  
  function bgChanger(color){ 
    setBg(color)
  }

  return (
    <>
      <div className="container" style={{backgroundColor : bg}}>
        <div className="bar">
          <button className="btn" onClick={()=>{bgChanger('red')}}>Red</button>
          <button className="btn" onClick={()=>{bgChanger('green')}}>Green</button>
          <button className="btn" onClick={()=>{bgChanger('yellow')}}>Yellow</button>
          <button className="btn" onClick={()=>{bgChanger('pink')}}>Pink</button>
        </div>
      </div>
    </>
  );
}

export default App;
