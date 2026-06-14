import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'


function App() {
  const [color, setcolor] = useState("bg-white-500")

  return (
  <div className={`${color}  h-screen flex items-center justify-center `}>
    <div className={` h-20 w-200 absolute top-180 left-150 border-2 border-black flex  items-center justify-center gap-6 rounded-lg `} >
      <button  className=" bg-red-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-red-500")}>Red</button>
      <button className=" bg-green-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-green-500")}>Green</button>
      <button className="bg-blue-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-blue-500")}>Blue</button>
      <button className="bg-yellow-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-yellow-500")}>Yellow</button>
      <button className="bg-orange-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-orange-500")}>Orange</button>
      <button className="bg-cyan-500 border-2 border-black h-15 w-20 rounded-lg" onClick={() =>setcolor("bg-cyan-500")}>Cyan</button>
    </div>


  </div>
  )
}

export default App
