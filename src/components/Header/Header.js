import logo from "../../assets/logo.svg";
import Nav from "../Nav/Nav";
import "./Header.css";

function Header() {
  return (
    <header className="header" id="home">
      <img src={logo} alt="Little Lemon logo" className="header__logo" />
      <Nav />
    </header>
  );
}

export default Header;
