import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { Container } from 'react-bootstrap'
import Izbornik from './components/Izbornik'
import { Route, Routes } from 'react-router-dom'
import { RouteNames } from './constants'
import Home from './pages/Home'
import VozilaPregled from './pages/vozila/VozilaPregled'
import VoziloNovo from './pages/vozila/VoziloNovo'
import VoziloPromjena from './pages/vozila/VoziloPromjena'

function App() {
  return (
    <Container>
      <Izbornik />
      <Routes>
        <Route path={RouteNames.HOME}             element={<Home />} />
        <Route path={RouteNames.VOZILA}           element={<VozilaPregled />} />
        <Route path={RouteNames.VOZILA_NOVO}      element={<VoziloNovo />} />
        <Route path={RouteNames.VOZILA_PROMJENA}  element={<VoziloPromjena />} />
      </Routes>
      <hr />
      &copy; {IME_APLIKACIJE} | Ivan Blešić
    </Container>
  )
}

import { IME_APLIKACIJE } from './constants'
export default App
