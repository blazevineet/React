import { useState,useCallback ,useEffect,useRef} from 'react'

import './App.css'

function App() {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  
  const [includeNumbers, setIncludeNumbers] = useState(false)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const passwordRef = useRef(null)
  
    
  const generatePassword =useCallback( () => {
      let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
      const num="0123456789";
      const sym="!@#$%^&*()_+";
      let password = "";
      if(includeNumbers ){
        str+=num;
      }
      if(includeSymbols){
        str+=sym;
      }
      for(let i=0;i<length;i++){
        const randomIndex = Math.floor(Math.random() * str.length);
        password += str[randomIndex];
      }
      setPassword(password);
    }, [length, includeNumbers, includeSymbols,setPassword])
    useEffect(() => {
      generatePassword();
    }, [length,includeNumbers,includeSymbols,generatePassword])
    

const copymethod = () => {
  passwordRef.current?.select();
  navigator.clipboard.writeText(password)
  alert("password copied to clipboard")
}
  

  return (
    <>
    <div className="bg-cyan-900 w-[1080px] h-[450px] flex flex-col items-center px-5  text-white rounded-lg absolute left-100 top-50">  
      <h1 className="text-3xl mb-4">Password Generator</h1>
      <div className="mb-4">
        <input  
        className="w-200 p-2 text-center text-lg rounded-md bg-white border border-gray-700 text-black text-bold"
        type="text"
        value={password}
        readOnly
        placeholder="Generated Password"
          ref={passwordRef}
       
        />
        <button className="ml-2 p-2 bg-blue-500 rounded-md hover:bg-blue-600" onClick={copymethod}>
          copy
        </button>
          
      </div> 
      <div className="mb-4">
        
        <input
          type="range"
          value={length}
          min="4"
          max="100"
          onChange={(e) => setLength(e.target.value)}
          
          className="w-46 p-1 rounded-md text-center text-black left-[100px]"
        />
        <label className="mr-2">Length:{length}</label>

      </div>
      <div className="mb-4">
        <input
          type="checkbox"
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(prev => !prev)}
          className="mr-2"
        />
        <label>Include Numbers</label>
        </div>
        <div className="mb-4">
        <input
          type="checkbox"
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(prev => !prev)}
          className="mr-2"
        />
        <label>Include Symbols</label>
      </div>
      
      
      
      
    </div>

    </>

   
  )
}

export default App
