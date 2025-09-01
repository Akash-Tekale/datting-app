import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header.jsx'
import DatingCards from './Components/DatingCard.jsx'
import SwipeButtons from './Components/SwipeButtons.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <Header/>
      <DatingCards/>
      <SwipeButtons/>
    </div>
  )
}

export default App
