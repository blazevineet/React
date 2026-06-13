import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(15)

  const fun = () => {
    
    if( count>=20){
      
      alert("value should be between 0 and 20")
      return
    }
    setCount(count + 1)
    
  }
  const fun1 = () => {
    
    if(count<=0){
      
      alert("value should be between 0 and 20")
      return
    }
  setCount(count - 1)}
  

  return (
    <>
     <h1>Counter {count}</h1>
    <button onClick={fun} >increase value{count}</button>
    <br />
    <button onClick={fun1}>decrease value{count}</button>
    </>
   
    
  )
}

export default App
