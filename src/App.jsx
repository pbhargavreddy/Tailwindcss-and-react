import { useState } from "react"

function Count(){
  const [count , setCount] = useState(0)
  function Increase(){
    setCount(prev => prev + 1)
  }
  return(
    <>
    <h1>{count}</h1>
    <button 
        onClick = {Increase} 
        className="bg-blue-400 text-black px-2 py-4 rounded-2xl mt-4 w-50 flex justify-center hover:bg-blue-600 transition-colors"
        >
        Increase
      </button>
    </>
  )
}
function App(){
  
  return(
    <div className="h-screen flex justify-center items-center flex-col bg-amber-400">
      <Count></Count>
      <Count />
    </div>
  )
}

export default App