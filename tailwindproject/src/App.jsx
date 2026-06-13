import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App({Name}) {
  

  return (
    <div className="bg-green-100 min-h-screen flex flex-col items-center justify-center text-blue-900 ">
      <h1 >Welcome to Tailwind CSS with Vite and React!{Name}</h1>
      </div>
  )
}

export default App
