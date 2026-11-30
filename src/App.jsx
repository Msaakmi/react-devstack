import {Routes, Route} from 'react-router'

import './App.css'
import Home from './pages/home/home'
import Navbar from './components/navbar'
import NotFound from './pages/not-found/notFound'
import ProjectDetail from './pages/project-detail/projectDetail'
import Projects from './pages/projects/projects'
import Technologies from './pages/technologies/technologies'
import TechnologyDetail from './pages/technology-detail/technologyDetail'

function App() {


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="project-detail" element={<ProjectDetail />} />
        <Route path="technologies" element={<Technologies />} />
        <Route path="technology-detail" element={<TechnologyDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
