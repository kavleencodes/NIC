import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PMQuote from './components/PMQuote.jsx'
import DigitalIndiaInitiatives from './components/initiatives.jsx'
import MinistryOrgs from './components/ministry.jsx'
import SchemesVacanciesTenders from './components/Schemes.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header></Header>
    <Hero/>
    <PMQuote></PMQuote>
    <MinistryOrgs/>
    <SchemesVacanciesTenders/>
    <Footer/>
    </>
  )
}

export default App
