import { Link } from "react-router"

function Technologies({ technologies }) {
  return (
    <div className="Technologies">
      <h1>Technologies</h1>

      <div className="techs">
        {technologies.map(tech => (
          <div key={tech.id} className="techspecs">
            <p className="icon">{tech.icon}</p>
            <h2>{tech.name}</h2>
            <p>{tech.category}</p>
            <p>{tech.description}</p>

            <Link to={`/technologies/${tech.id}`}>
              Ver detalles
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Technologies