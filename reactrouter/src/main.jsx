import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import App from './App.jsx'
import About from './Components/About.jsx'
import Github, { githubLoader } from './Components/Github.jsx'
import Home from './Components/Home.jsx'
import Error from './Components/Error.jsx'
const router = createBrowserRouter(
  createRoutesFromElements(
    <>
    
    
    <Route path='/' element={<App />}>
    <Route index element={<Home />} />
    <Route path='about' element={<About />} />
    
    <Route path='/github/:username' loader={githubLoader} element={<Github />} />
    
    </Route>
    <Route path='*'  element={<Error/>} />
    </>
    
   
    
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <RouterProvider router={router} />

    
  </StrictMode>,
)
