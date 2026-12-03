import {Routes, Route, Navigate} from 'react-router'
import {PROJECTS, TECHNOLOGIES} from "./data/projects.js"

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
        <Route path="/projects" element={<Projects projects={PROJECTS} technologies={TECHNOLOGIES} />} />
        <Route path="/projects/:projectId" element={<ProjectDetail projects={PROJECTS} technologies={TECHNOLOGIES}/>} />
        <Route path="/technologies" element={<Technologies technologies={TECHNOLOGIES}/>} />
        <Route path="/technology" element={<Navigate to="/technologies" replace />} />
        <Route path="/technologies/:techId" element={<TechnologyDetail projects={PROJECTS} technologies={TECHNOLOGIES} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
