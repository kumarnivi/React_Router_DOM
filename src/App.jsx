import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import NavBar from './Components/Navbar'
import Home from './Components/Pages/Homepage'
import About from './Components/Pages/AboutPage'
import UserDetails from './Components/Pages/UserDetailsPage'
import { Routes , Route} from 'react-router-dom'

function App() {


  return (
    <>
      {/* Components Updated */}
       {/* Navi bar */}
       <NavBar/>
<Routes >
  <Route exact  path="/" element={<Home/>}  ></Route>
  <Route path='/About' element={<About/>}></Route>
  <Route path="/user/:id" element={<UserDetails />} />
</Routes>

    </>
  )
}

export default App
