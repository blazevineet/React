import React from 'react'
import {NavLink} from 'react-router-dom'

import {Outlet} from 'react-router-dom'

function App() {
  return (
    <div>
        <ul>

           <li><NavLink  to='/' style={({ isActive }) => ({
    color: isActive ? "red" : "black",
    fontWeight: isActive ? "bold" : "normal"
  })}>Home</NavLink></li>
           <li><NavLink to='/about'>About</NavLink></li>
           <li><NavLink to='/github'>Github</NavLink></li>
        </ul>
        <Outlet />
        
    </div>
  )
}

export default App