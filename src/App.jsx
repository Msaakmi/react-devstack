import {Routes, Route, Navigate} from 'react-router'
import PROJECTS from "./data/projects.js"

import './App.css'
import Home from './pages/home/home'
import Navbar from './components/navbar'
import NotFound from './pages/not-found/notFound'
import ProjectDetail from './pages/project-detail/projectDetail'
import Projects from './pages/projects/projects'
import Technologies from './pages/technologies/technologies'
import TechnologyDetail from './pages/technology-detail/technologyDetail'
import { useState } from 'react'

function App() {
  const [projects, setProjects] = useState(PROJECTS)


  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects projects={projects} />} />
        <Route path="/projects/:projectId" element={<ProjectDetail />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/technology" element={<Navigate to="/technologies" replace />} />
        <Route path="/technologies/:techId" element={<TechnologyDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  )
}

export default App
