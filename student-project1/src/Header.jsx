import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <h2>UCER Allahabad  (Created by Nikhil Shrivastav)</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;