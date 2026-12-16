import restaurantFood from "../../assets/restauranfood.jpg";
import Button from "../Button/Button";
import "./CallToAction.css";

function CallToAction() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__content">
        <h1 id="hero-title" className="hero__title">
          Little Lemon
        </h1>
        <h2 className="hero__subtitle">Chicago</h2>
        <p className="hero__text">
          We are a family owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </p>
        <Button to="/booking">Reserve a Table</Button>
      </div>
      <img
        className="hero__image"
        src={restaurantFood}
        alt="Mediterranean food served at Little Lemon"
      />
    </section>
  );
}

export default CallToAction;
