import './App.css'
import { useCallback, useState ,useEffect ,useRef} from 'react'
function App() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(8)
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeCharacters, setIncludeCharacters] = useState(false)
  //useRef hook
  const passwordRef =useRef(null)

 
  //in useCallback hook we can use the function and it will not be recreated on every render, it will only be recreated when the dependencies change. This is useful for performance optimization, especially when passing functions as props to child components.
  const generatePassword = useCallback(()=>{
    let pass=''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    if(includeNumbers){
      str+='0123456789'
    }
    if(includeCharacters){
      str+='!@#$%^&*()_+'
    }
    for(let i=1; i<=length; i++){
      let charIndex=Math.floor(Math.random()*str.length + 1)
      pass+=str.charAt(charIndex)
    }
    setPassword(pass)
  },[length, includeNumbers, includeCharacters]) //so basically at every render the fun will not recreated it will only be recreated when the dependencies change, so this is a performance optimization technique.

  //generatePassword() this is not allowed here because it will cause an infinite loop of re-renders. Instead, we can use the useEffect hook to call the function when the dependencies change.



  //useEffect hooks basically run effect at in a callback fun depending on the dependencies, so here we are calling the generatePassword function whenever the length, includeNumbers, or includeCharacters state changes. This way, we can generate a new password whenever the user changes any of these options.
  useEffect(()=>{
    generatePassword()
  },[length, includeNumbers, includeCharacters])

  const copyToClipboard = ()=>{
    passwordRef.current.select()
    window.navigator.clipboard.writeText(password)
  }

  return (
    <>
    <h1>Password Generator</h1>
    <div className="container">
      <input type="text" className='cin' value={password} ref={passwordRef}/>
      <button className='copyBtn' onClick={()=>copyToClipboard()}
      >Copy</button>
      <br />
      <div className="lowerCont">
      <label>
        <input type='range'
        min='8'
        max='20'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        ({length}) Length
      </label>
      <label>
        <input type='checkbox'
        defaultChecked={includeNumbers}
        onChange={()=>{setIncludeNumbers((prev)=>!prev)}}
        />
        Numbers
      </label>
      <label>
      <input type='checkbox' 
        defaultChecked={includeCharacters}
        onChange={()=>{setIncludeCharacters((prev)=>!prev)}}
      />
        characters
      </label>
      </div>
    </div>
    </>
  )
}

export default App
