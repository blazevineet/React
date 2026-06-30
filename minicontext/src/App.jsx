import React from 'react'
import UserContextProvider from './Context/UsercontextProvider.jsx'
import Login from './components/login.jsx'
import Profile from './components/profile.jsx'
import 

function App() {
  return (
    <UserContextProvider>
      <h1>Welcome to the User Context App</h1>
      <Login />
      <Profile />
    </UserContextProvider>
  )
}

export default App