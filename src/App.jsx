import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'
import { FinanceProvider } from './Context/FinanceProvider'
import Dashboard from './Pages/Dashboard'

function App() {


  return (
    <>
      <FinanceProvider>
        <Dashboard />
      </FinanceProvider>
    </>
  )
}

export default App
