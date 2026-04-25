import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  document.getElementById('counter').innerText = count
  const increament= ()=>{
      setCount(count+1)
  }
  const decreament= ()=>{
      setCount(count-1)
  }
  const reset= ()=>{
      setCount(0)
  }

  return (
    <>
    <div className="main">
      <h1 color='white'>Counter App</h1>
      <h3 id='counter'>Counter</h3>
      <div className="div1">
      <button onClick={increament}>Increament</button>
      <button onClick={decreament}>Decreament</button>
      </div>
      <div className="div2">
      <button onClick={reset}>Reset</button>
      </div>
      </div>
    </>
  )
}

export default App
