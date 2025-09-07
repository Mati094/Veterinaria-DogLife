import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav style={{ padding: "1rem", background: "#2c3e50" }}>
      <Link to="/" style={{ margin: "0 1rem", color: "#ecf0f1" }}>Inicio</Link>
      <Link to="/about" style={{ margin: "0 1rem", color: "#ecf0f1" }}>Quiénes Somos</Link>
      <Link to="/news" style={{ margin: "0 1rem", color: "#ecf0f1" }}>Noticias</Link>
    </nav>
  );
};

export default Navbar;
