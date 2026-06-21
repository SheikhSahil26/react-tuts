import { useCallback, useState ,useEffect ,useRef} from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [length,setLength]=useState(8);
  const [numberAllowed,setNumberAllowed]=useState(false);
  const [charAllowed,setCharacterAllowed]=useState(false);
  const [password,setPassword]=useState("");

  const passwordRef=useRef(null);


  const passwordGenerator=useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZqwertyuiopasdfghjklzxcvbnm";


    if(numberAllowed)str+="1234567890";
    if(charAllowed)str+="!@#$%^&*";

    for(let i=0;i<length;i++){
      let idx=Math.floor(Math.random()*str.length+1);
      pass+=str.charAt(idx);
    }
    setPassword(pass);


  },[length,numberAllowed,charAllowed,setPassword]);

  const copyToClipBoard=useCallback(()=>{
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  },[password])

  useEffect(()=>{
    passwordGenerator()
  },[length,numberAllowed,charAllowed,passwordGenerator]);

  return (
    <>
      <h1>Password Generator</h1>
      <input type="text" className='inputField' value={password} placeholder='password' ref={passwordRef}/>
      <button onClick={copyToClipBoard}>copy</button>
      <div>
        <input type="range" min={8} max={100} value={length} onChange={(e)=>{
          setLength(e.target.value);
        }} />
        <label>Length:{length}</label>
      </div>
      <div>
        <input type="checkbox" defaultChecked={numberAllowed} onChange={()=>{
          setNumberAllowed((prev)=>!prev);
        }}/>
        <label>number</label>
      </div>
      <div>
      <input type="checkbox" defaultChecked={charAllowed} onChange={()=>{
          setCharacterAllowed((prev)=>!prev);
        }}/>        <label>character</label>
      </div>
    </>
  )
}

export default App
