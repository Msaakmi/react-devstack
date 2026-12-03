import { Link, useParams, useSearchParams } from "react-router"

function TechnologyDetail ({ technologies }) {
  const { techId } = useParams()
  const [ searchParams ] = useSearchParams()

  const fromProject = searchParams.get("from")

  const technology = technologies.find(tech => tech.id === techId)

    if (!technology) {
    return (
      <div>
        <h1>Tech no encontrada</h1>
        <Link to="/projects">Volver a las techs</Link>
      </div>
    )
  }
return (
  <div className="TechnologyDetail">
    <h1>Technology Detail</h1>

    <div className="details">
      <span className="icon">{technology.icon}</span>

      <div className="description">
        <h1>{technology.name}</h1>
        <p>{technology.category}</p>
      </div>

      <p>{technology.description}</p>
    </div>

    <Link to={fromProject === null ? "/technologies" : `/projects/${fromProject}`}>{fromProject === null ? "Vuelve a techs" : "Vuelve al proyecto"}</Link>

  </div>
)
}

export default TechnologyDetail