import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'

import Home from './Component/Home'
import Contact from './Component/Contact'
import Skills from './Component/Skills'
import Education from './Component/Education'
import Projects from './Component/Projects'




const App = () => {
  
  
  
  
  return (
    <div>
     
          <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Education' element={<Education/>}/>
        <Route path='/Skills' element={<Skills/>}/>
        <Route path="/Projects" element={<Projects/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
  
    </div>
  )
}

export default App
