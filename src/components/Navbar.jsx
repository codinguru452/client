import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg catalog-nav">
      <div className="container">
        <Link className="navbar-brand brand-mark" to="/">
          <span className="brand-icon" aria-hidden="true">O</span>
          OpenShelf
        </Link>
        <div className="ms-auto">
          <NavLink to="/" end className={({ isActive }) => `nav-link catalog-nav-link ${isActive ? "active" : ""}`}>
            Browse books
          </NavLink>
        </div>
      </div>
    </nav>
  );
}