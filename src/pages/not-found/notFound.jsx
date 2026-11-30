import { Link } from "react-router";

function NotFound () {
  return(
    <div>
      <h1>Ups... no hemos encontrado nada aquí.</h1>
      <h2><Link to="/">Vuelve a la home</Link></h2>
    </div>
  )
}

export default NotFound