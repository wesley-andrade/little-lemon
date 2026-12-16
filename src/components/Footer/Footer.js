import { Link } from "react-router-dom";
import logo from "../../assets/secondaryLogo.png";
import "./Footer.css";

const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Menu", href: "/#menu" },
  { label: "Reservations", href: "/booking" },
  { label: "Order Online", href: "/order" },
  { label: "Login", href: "/login" },
];

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "Twitter", href: "https://www.twitter.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

function Footer() {
  return (
    <footer className="footer">
      <img className="footer__logo" src={logo} alt="Little Lemon logo" />

      <nav aria-labelledby="footer-nav-title">
        <h2 id="footer-nav-title" className="footer__title">
          Navigation
        </h2>
        <ul>
          {pages.map((page) => (
            <li key={page.href}>
              <Link className="footer__link" to={page.href}>
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section aria-labelledby="footer-contact-title">
        <h2 id="footer-contact-title" className="footer__title">
          Contact
        </h2>
        <address className="footer__address">
          123 Mediterranean Avenue
          <br />
          Chicago, IL 60605
          <br />
          United States
          <br />
          <a className="footer__link" href="tel:+13125550184">
            +1 (312) 555-0184
          </a>
          <br />
          <a className="footer__link" href="mailto:contact@littlelemon.com">
            contact@littlelemon.com
          </a>
        </address>
      </section>

      <nav aria-labelledby="footer-social-title">
        <h2 id="footer-social-title" className="footer__title">
          Socials
        </h2>
        <ul>
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className="footer__link"
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${social.label} (opens in a new tab)`}
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <p className="footer__copyright">
        {new Date().getFullYear()} © Little Lemon
      </p>
    </footer>
  );
}

export default Footer;
