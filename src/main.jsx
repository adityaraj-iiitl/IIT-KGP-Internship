import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Home'
import Buy from './buy'
import Vsong from './vaishnavsong'
import Bg from './bg'
import Navbar from './Navbar'
import Footer from './Footer'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <main style={{ flex: 1, width: "100%", overflow: "auto" }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/vaishnavsong" element={<Vsong />} />
        <Route path="/bg" element={<Bg />}></Route>
      </Routes>
    </main>
    <Footer />
  </BrowserRouter>
)
