import { NavLink } from "react-router";
import "./navbar.css"

function Navbar () {
  return(
    <nav className="Navbar">
      <NavLink className="a" to="/">Home</NavLink>
      <NavLink className="a" to="projects">Projects</NavLink>
      <NavLink className="a" to="technologies">Technologies</NavLink>
    </nav>
  )
}

export default Navbar