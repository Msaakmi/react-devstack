import { Link } from "react-router"
import "./projects.css"
import { useSearchParams } from "react-router"

function Projects ({ projects, technologies }) {
  const [searchParams, setSearchParams] = useSearchParams()

  const selectedTech = searchParams.get("tech")

  const handleTechs = (id) => {
    setSearchParams({"tech": id})
  }

  const visibleProjects = selectedTech ? projects.filter(project => project.technologies.includes(selectedTech)) : projects
  return (
    <div className="Projects">
      <h1>Projects</h1>
      <div className="filters">
        {technologies.map(technology => (
          <button onClick={() => handleTechs(technology.id)} key={technology.id} className={technology.id === selectedTech ? "techBtn active" : "techBtn"}>
            {technology.name}
          </button>
        ))}
        <button onClick={() => setSearchParams({})} className={selectedTech === null ? "techBtn active" : "techBtn"}>Todas las techs</button>
      </div>
      <ul className="projectList">
        {visibleProjects.map(project => (
            <li key={project.id} className="projectInformation">
              <span className="icon">{project.icon}</span>
              <p><strong>{project.name}</strong></p>
              <p>{project.category}</p>
              <Link to={`/projects/${project.id}`}>Ver detalles</Link>
            </li>
            )
          )
        }
      </ul>
    </div>
  )
}

export default Projects
