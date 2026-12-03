import logo from "../assets/secondaryLogo.png";

function Footer() {
  return (
    <footer>
      <img src={logo} alt="Little Lemon logo" />

      <nav aria-label="Footer navigation">
        <h2>Navigation</h2>
        <ul>
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/menu">Menu</a>
          </li>
          <li>
            <a href="/reservations">Reservations</a>
          </li>
          <li>
            <a href="/order">Order Online</a>
          </li>
          <li>
            <a href="/login">Login</a>
          </li>
        </ul>
      </nav>

      <section>
        <h2>Contact</h2>
        <address>
          123 Mediterranean Avenue
          <br />
          Chicago, IL 60605
          <br />
          United States
          <br />
          <a href="tel:+13125550184">+1 (312) 555-0184</a>
          <br />
          <a href="mailto:contact@littlelemon.com">contact@littlelemon.com</a>
        </address>
      </section>

      <nav aria-label="Social media">
        <h2>Socials</h2>
        <ul>
          <li>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </li>
          <li>
            <a href="https://www.twitter.com/" target="_blank" rel="noreferrer">
              Twitter
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </li>
        </ul>
      </nav>

      <p>{new Date().getFullYear()} © Little Lemon</p>
    </footer>
  );
}

export default Footer;
