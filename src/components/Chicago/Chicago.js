import restaurant from "../../assets/restaurant.jpg";
import restaurantChef from "../../assets/restaurantChef.jpg";
import "./Chicago.css";

function Chicago() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div>
        <h2 id="about-title" className="about__title">
          Little Lemon
        </h2>
        <h3 className="about__subtitle">Chicago</h3>
        <p className="about__text">
          Little Lemon Chicago is a family owned Mediterranean restaurant
          located in the heart of the city. The restaurant is run by brothers
          Mario and Adrian, who have always had a passion for cooking and
          serving delicious food. Growing up in a Mediterranean household, the
          brothers were exposed to traditional recipes from an early age, and
          they decided to bring those recipes to the masses with a modern twist.
          At Little Lemon, you can expect to find a menu full of classic dishes
          with a creative twist that makes them stand out from the rest. Whether
          you're looking for a quick lunch or a leisurely dinner, Little Lemon
          Chicago is the perfect place to indulge in a delicious meal in a cozy
          and welcoming atmosphere.
        </p>
      </div>
      <div className="about__gallery">
        <img
          className="about__image"
          src={restaurant}
          alt="Interior of the Little Lemon restaurant"
        />
        <img
          className="about__image"
          src={restaurantChef}
          alt="Chef preparing food at Little Lemon"
        />
      </div>
    </section>
  );
}

export default Chicago;
