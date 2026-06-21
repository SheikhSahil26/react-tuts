import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [timer,setTimer] = useState(0)
  const [isStart,setIsStarted] = useState(false)

  console.log("hello")

  const handleStart = ()=>{
    setIsStarted(!isStart);
  }

  useEffect(()=>{
    if(!isStart) return;
      const intervalId =  setInterval(()=>{
        setTimer((prev)=>prev+1);
      },1000)
       return () => clearInterval(intervalId);
  },[isStart])

  return (
    <> 
    <h3>{timer}</h3> 
    <button onClick={handleStart}>{isStart?"Pause":"Start"}</button>
      
    </>
  )
}

export default App
