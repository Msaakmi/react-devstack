import { NavLink } from "react-router";

function Navbar () {
  return(
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="projects">Projects</NavLink>
      <NavLink to="project-detail">Project Detail</NavLink>
      <NavLink to="technologies">Technologies</NavLink>
      <NavLink to="technology-detail">Technology Detail</NavLink>
    </nav>
  )
}

export default Navbar