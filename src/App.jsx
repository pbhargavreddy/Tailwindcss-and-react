import { useState } from "react"

function App(){
  const [count , setcounter] = useState(0)
  function Increase() {
    setcounter(count+1)
  }

  return(
    <div className="h-screen flex justify-center items-center flex-col bg-amber-400">
      <h1 className="text-black text-2xl"> {count}</h1>
      <button 
        onClick = {Increase} 
        className="bg-blue-400 text-black px-2 py-4 rounded-2xl mt-4 w-50 flex justify-center hover:bg-blue-600 transition-colors"
        >
        Increase
      </button>
    </div>
  )
}

export default App