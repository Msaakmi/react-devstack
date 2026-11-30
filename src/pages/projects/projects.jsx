import { Link } from "react-router"

function Projects ({ projects }) {
  return (
    <div>
      <h1>Projects</h1>
      <ul>
        {projects.map(project => (
          <li key={project.id}>
            <span>{project.icon}</span>
            <p><strong>{project.name}</strong></p>
            <p>{project.category}</p>
            <Link></Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Projects
