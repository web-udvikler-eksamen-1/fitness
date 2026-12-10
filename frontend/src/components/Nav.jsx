import { NavLink, Link } from "react-router";
import logo from "../assets/logo.webp";

export default function Nav() {
  return (
    <nav className="flex flex-wrap items-center gap-8 px-10 py-6">
      <Link to="/">
        <img src={logo} alt="Frids Fitcenter" className="h-10 w-auto" />
      </Link>
      <NavLink to="/">Holdplan</NavLink>
      <NavLink to="/mine-bookinger">Mine Bookinger</NavLink>
      <NavLink to="/min-profil">Min Profil</NavLink>
      <NavLink to="/instruktorer">Instruktører</NavLink>
    </nav>
  );
}
