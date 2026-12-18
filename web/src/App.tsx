import { useState } from 'react'
import  TodoPage  from "./pages/TodoPage"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return <div className="App">
    <TodoPage/>
  </div>
}

export default App
