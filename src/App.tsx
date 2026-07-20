import { Routes, Route } from 'react-router'
import IntroHome from './pages/IntroHome'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Showoff from './pages/Showoff'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<IntroHome />} />
      <Route path="/home" element={<Home />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/showcase" element={<Showoff />} />
    </Routes>
  )
}
