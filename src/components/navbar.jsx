import { NavLink } from "react-router";
import "./navbar.css"

function Navbar () {
  return(
    <nav className="Navbar">
      <div>
        <span></span>
        <h1>DevStack</h1>
      </div>
      <div>
      <NavLink className="a" to="/">Home</NavLink>
      <NavLink className="a" to="projects">Projects</NavLink>
      <NavLink className="a" to="technologies">Technologies</NavLink>
      </div>
    </nav>
  )
}

export default Navbar