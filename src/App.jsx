import { useState, useEffect } from 'react'
import './App.css'


function App() {
  const [count, setCount] = useState(0)
const [name,setName]= useState('hammad')


  useEffect(
  ()=>{
    console.log('hammad')
  },[name]
)
  return (
    <>
      <div>
   
      </div>
      <h1>Vite + React</h1>

      <div className="card">
        <button onClick={() => setName((name) => name ='shah')}>
          Name is {name}

        </button>

      
        <button onClick={() => setCount((count) => count +1)}>
          count is {count}

        </button>
      </div>
      
    </>
  )
}

export default App
