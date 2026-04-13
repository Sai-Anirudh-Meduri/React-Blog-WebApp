import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`navbar ${theme}`}>
      <h1>My Blog</h1>

      <nav className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <button onClick={toggleTheme} className="theme-btn">
        {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>
    </header>
  );
}

export default Navbar;