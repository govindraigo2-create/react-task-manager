import './App.css'
import { Navbar } from './pages/Navbar'
import { BrowserRouter, Routes, Route, Navigate } from
  'react-router-dom';
import { Home } from './pages/Home'
import AboutUs from './pages/AboutUs'
import { Safety } from './pages/Safety'
import { Blog } from './pages/Blog'
import { Press } from './pages/Press'
import { Careers } from './pages/Careers'
import { ContactUs } from './pages/ContactUs'
import { BookRide } from './pages/BookRide';
function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/press" element={<Press />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/bookride" element={<BookRide />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
