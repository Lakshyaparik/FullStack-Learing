import "./App.css";
import { useState , useCallback ,useEffect ,useRef} from "react";
function App() {
  const [Length, setLength] = useState(8);
  const [AllowChars, setAllowChars] = useState(false);
  const [AllowNums, setAllowNums] = useState(false);
  const [Password, setPassword] = useState("");
  const passwordRef = useRef(null);

  const generatePassword = useCallback(()=>{
    let password = "";
    let string = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(AllowChars) string += "!@#$%^&*()_+";
    if(AllowNums) string += "0123456789";

    for(let i=0;i<Length;i++){
      const randomIndex = Math.floor(Math.random() * string.length);
      password += string[randomIndex];
    }

    setPassword(password);
    console.log(password);
    

  },[
    Length,AllowChars,AllowNums
  ])
  const copyPassword = ()=>{
    window.navigator.clipboard.writeText(Password);
    passwordRef.current?.select()
  }
  useEffect(()=>{
    generatePassword();
  },[
    Length,AllowChars,AllowNums
  ])

  return (
    <div className="container">
      <h1>Password Generator</h1>

      <div className="top-row">
        <input type="text" value={Password} placeholder="Password" readOnly ref={passwordRef} />
        <button onClick={copyPassword}>Copy</button>
      </div>

      <div className="option">
        <input type="range" min="8" max="30" value={Length} onChange={(e)=>setLength(e.target.value)} />
        <label>Length : {Length}</label>
      </div>

      <div className="option">
        <input type="checkbox" id="chars" checked={AllowChars} onChange={(e)=>setAllowChars(e.target.checked)}/>
        <label htmlFor="chars">Allow characters</label>
      </div>

      <div className="option">
        <input type="checkbox" id="nums" checked={AllowNums} onChange={(e)=>setAllowNums(e.target.checked)}/>
        <label htmlFor="nums">Allow numbers</label>
      </div>
    </div>
  );
}

export default App;