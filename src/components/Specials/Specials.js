import { Link } from "react-router-dom";
import dishIcon from "../../assets/dishIcon.svg";
import dishes from "./specialsData";
import Button from "../Button/Button";
import "./Specials.css";

function SpecialCard({ name, price, image, alt, description }) {
  return (
    <article className="special-card">
      <img className="special-card__image" src={image} alt={alt} />
      <div className="special-card__body">
        <div className="special-card__heading">
          <h3 className="special-card__name">{name}</h3>
          <p className="special-card__price">{price}</p>
        </div>
        <p className="special-card__description">{description}</p>
        <Link
          className="special-card__link"
          to="/order"
          aria-label={`Order ${name} for delivery`}
        >
          Order a delivery
          <img src={dishIcon} alt="" />
        </Link>
      </div>
    </article>
  );
}

function Specials() {
  return (
    <section className="specials" id="menu" aria-labelledby="specials-title">
      <div className="specials__header">
        <h2 id="specials-title" className="specials__title">
          This Weeks Specials!
        </h2>
        <Button to="/#menu">Online Menu</Button>
      </div>
      <div className="specials__list">
        {dishes.map((dish) => (
          <SpecialCard key={dish.name} {...dish} />
        ))}
      </div>
    </section>
  );
}

export default Specials;
