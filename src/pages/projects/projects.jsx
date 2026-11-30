import { Link } from "react-router"
import "./projects.css"

function Projects ({ projects }) {
  return (
    <div className="Projects">
      <h1>Projects</h1>
      <ul className="projectList">
        {projects.map(project => (
          <li key={project.id} className="projectInformation">
            <span className="icon">{project.icon}</span>
            <p><strong>{project.name}</strong></p>
            <p>{project.category}</p>
            <Link to={`/projects/${project.id}`}>Ver detalles</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Projects
