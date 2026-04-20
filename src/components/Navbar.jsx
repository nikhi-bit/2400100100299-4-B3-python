import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <Link to="/" className="logo gradient-text">EduAI</Link>
      <div className="links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/profile">Profile</NavLink>
        <NavLink to="/admin">Admin</NavLink>
        <Link to="/login" className="btn btn-outline" style={{ padding: '8px 16px', marginLeft: '8px' }}>Login</Link>
      </div>
    </nav>
  );
}