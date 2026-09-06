import './App.css'
import { useState } from 'react'
function App() {
  let [length, setLength] = useState(10)

  return (
    <>
    <h1>Password Generator</h1>
    <div className="container">
      <input type="text" className='cin' />
      <button>Copy</button>
      <br />
      <div className="lowerCont">
      <label>
        <input type='range' 
        min='0'
        max='100'
        />
        ({length}) Length
      </label>
      <label>
        <input type='checkbox' />
        Numbers
      </label>
      <label>
      <input type='checkbox' />
        chacters
      </label>
      </div>
    </div>
    </>
  )
}

export default App
