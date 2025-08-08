import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Profile from "./pages/Profile"
import Service from "./pages/Service"
import Gallery from "./pages/Gallery"
import Articles from "./pages/Articles"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
function App() {
  

  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/profile' element={<Profile/>}></Route>
        <Route path='/service' element={<Service/>}></Route>
        <Route path='/gallery' element={<Gallery/>}></Route>
        <Route path='/articles' element={<Articles/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
