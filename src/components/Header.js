import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
  const getClass = ({ isActive }) => (isActive ? "nav-active" : null);

  return (
    <header className="container">
      <Link to="/">
        <img
          className="logo"
          src={logo}
          alt="Kwacha Tech logo"
          title="Kwacha Tech | Home"
        />
      </Link>

      <nav>
        <NavLink to="/" className={getClass}>
          Home
        </NavLink>
        
        <NavLink to="/categories" className={getClass}>
          Categories
        </NavLink>
        <NavLink to="/register" className={getClass}>
        Register
        </NavLink>
        <NavLink to="/about" className={getClass}>
        About Us
        </NavLink>
       
      </nav>
    </header>
  );
}
