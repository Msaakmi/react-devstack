import { Link, useParams } from "react-router"
import "./projectDetail.css"

function ProjectDetail ({ projects, technologies }) {
  const { projectId } = useParams()
  const project = projects.find((project) => project.id === projectId)




  if (!project) {
    return (
      <div>
        <h1>Proyecto no encontrado</h1>
        <Link to="/projects">Volver a los proyectos</Link>
      </div>
    )
  }

  const projectTechs = technologies.filter(technology => project.technologies.includes(technology.id))



  return(
    <div className="ProjectDetail">
      <h1>Project Detail</h1>
      <div className="details">
        <span className="icon">{project.icon}</span>
        <div className="description">
          <h1>{project.name}</h1>
          <p>{project.category}</p>
        </div>
        <p>{project.description}</p>
        <div className="techs">
          {projectTechs.map(tech => (
            <div key={tech.id} className="techspecs">
            <p className="icon">{tech.icon}</p>
            <p>{tech.name}</p>
            <p>{tech.category}</p>
            <p className="center">{tech.description}</p>
            <Link to={`/technologies/${tech.id}?from=${project.id}`}>Ves a la tech</Link>
            </div>
          ))}
        </div>
      </div>
        <Link to="/projects">Volver a los Proyectos</Link>
    </div>
  )
}

export default ProjectDetail