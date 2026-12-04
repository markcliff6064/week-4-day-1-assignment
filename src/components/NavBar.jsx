function NavBar({ brand, links }) {
  return (
    <nav className="navbar">
      {/* Brand appears on the left side of the navigation bar. */}
      <h2>{brand}</h2>

      {/* map() creates one link for every item in the links array. */}
      <div className="nav-links">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default NavBar;
