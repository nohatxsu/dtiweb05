import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './screens/Home.jsx'
import About from './screens/About.jsx'
import Contact from './screens/Contact.jsx'
import Gallery from './screens/Gallery.jsx'
import Register from './screens/Register.jsx'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Routes path='/' element={<Home />} />
          <Routes path='/about' element={<About />} />
          <Routes path='/contact' element={<Contact />} />
          <Routes path='/sau/iot/gallery' element={<Gallery />} />
          <Routes path='/user/register' element={<Register />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App