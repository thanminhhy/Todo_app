import { useState } from 'react'
import  TodoPage  from "./pages/TodoPage"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <TodoPage/>
  )
}

export default App
