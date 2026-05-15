import { Link } from "react-router-dom"
import "../css/NavBar.css"
import LogoHeader from "../assets/LogoHeader.png"


function NavBar() {
  return <nav className="navbar">
    <div className="navbar-brand">
      <Link to="/">
        <img className="logo-header" src={LogoHeader} alt="Cinema Geek"></img>
      </Link>
    </div>
    <div className= "navbar-links">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/favorites" className="nav-link">Favorites</Link>
      <Link to="/watchlist" className="nav-link">Watchlist</Link>
    </div>
  </nav>
}

export default NavBar