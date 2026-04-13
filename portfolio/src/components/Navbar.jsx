const Navbar = () => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView();
  };

  return (
    <nav className="navbar">
      <ul className="nav-center">
        <li onClick={() => scrollToSection("home")}>Home</li>
        <li onClick={() => scrollToSection("projects")}>Projects</li>
        <li onClick={() => scrollToSection("about")}>About</li>
        <li onClick={() => scrollToSection("contact")}>Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;