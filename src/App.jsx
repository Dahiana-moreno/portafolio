import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Home from './home/home.jsx';
import ProjectCard from './projects/CardValidation.jsx';
import ProjectGot from './projects/Got.jsx';
import ProjectMdLinks from './projects/MdLinks.jsx';
import Projectevento from './projects/Events.jsx';
import ProjectGym from './projects/NfgGym.jsx';



import './App.css'


function App() {
  

  return (
    <>
 <Router>
  <Navbar />
  <Routes>
    <Route  path='/' element={<Home />}/>
    <Route path='/card' element={<ProjectCard />} />
    <Route path='/got' element={<ProjectGot />}/>
    <Route path='/mdlinks' element={<ProjectMdLinks />} />
    <Route path='/events' element={<Projectevento />}/>
    <Route path='/nfgGym' element={<ProjectGym />}/>
  </Routes>
 </Router>
 <footer>© {new Date().getFullYear()} July Dayana Becerra. Todos los derechos reservados</footer>

    </>
  )
}

export default App
