import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.jsx'
// function Appp() {
  

//   return (
//     <h1>vineet hvhvb| vite project</h1>
//   )
// }
const rend=React.createElement(
  'a',
  {
    href:'https://www.google.com',
    target:'_blank'
  },
  'Google',
)




ReactDOM.createRoot(document.getElementById('root')).render(
  
  
  rend
)
