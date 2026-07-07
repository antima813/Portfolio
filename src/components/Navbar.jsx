import React from "react";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="logo">
        <h2>Antima.</h2>
      </div>

      <nav>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <button className="hire-btn">Hire Me</button>
    </header>
  );
};

export default Navbar;