import { useState } from 'react'
import './App.css'
import {InputBox} from './components'
function App() {
  let [from,setFrom]=useState('usd')
  let [to,setTo]=useState('inr')
  return (
    <>
    <div className="container">
      <div className="main-container">
        <form onSubmit={(e)=>e.preventDefault()}>
          <InputBox label='from' defCurr={from}/>
          <InputBox label='to' defCurr={to}/>
          <button type='submit'>Convert Usd to Inr</button>
        </form>
      </div>
    </div>
    </>
  )
}

export default App
