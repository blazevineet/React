import React from 'react'
import { useState,useContext } from 'react'
import UserContext from '../Context/UserContext'

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const {setUser} = useContext(UserContext);


    const handle = (e) => {
        e.preventDefault();
        setUser({username,password});

    }
  return (
    
    <div>
        <h2>Login Page</h2>
        <input type="text"  value={username} 
        onChange={(e) => setUsername(e.target.value)}
        placeholder='Enter your username' />
        <input type="password" value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder='Enter your password' />
        <button onClick={handle}>Submit</button>
    </div>
  )
}

export default Login