import { Link } from "react-router-dom";
import { useState } from "react";
import "./Nav.css";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Menu", href: "/#menu" },
  { label: "Reservations", href: "/booking" },
  { label: "Order Online", href: "/order" },
  { label: "Login", href: "/login" },
];

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className="nav"
      aria-label="Main navigation"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={isOpen}
        aria-controls="nav-menu"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="nav__bar" />
        <span className="nav__bar" />
        <span className="nav__bar" />
      </button>

      <ul
        id="nav-menu"
        className={isOpen ? "nav__list nav__list--open" : "nav__list"}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link className="nav__link" to={link.href} onClick={closeMenu}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
