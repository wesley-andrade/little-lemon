import restaurantFood from "../../assets/restauranfood.jpg";
import greekSalad from "../../assets/greekSalad.jpg";
import bruschetta from "../../assets/bruschetta.svg";
import lemonDessert from "../../assets/lemonDessert.jpg";
import dishIcon from "../../assets/dishIcon.svg";
import person1 from "../../assets/person1.jpg";
import person2 from "../../assets/person2.jpg";
import person3 from "../../assets/person3.jpg";
import person4 from "../../assets/person4.jpg";
import restaurant from "../../assets/restaurant.jpg";
import restaurantChef from "../../assets/restaurantChef.jpg";
import "./Main.css";

function Button({ href, children }) {
  return (
    <a href={href} className="button">
      {children}
    </a>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Little Lemon</h1>
        <h2 className="hero__subtitle">Chicago</h2>
        <p className="hero__text">
          We are a family owned Mediterranean restaurant, focused on traditional
          recipes served with a modern twist.
        </p>
        <Button href="/reservations">Reserve a Table</Button>
      </div>
      <img
        className="hero__image"
        src={restaurantFood}
        alt="Mediterranean food served at Little Lemon"
      />
    </section>
  );
}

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
        <a className="special-card__link" href="/order">
          Order a delivery
          <img src={dishIcon} alt="" />
        </a>
      </div>
    </article>
  );
}

const dishes = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSalad,
    alt: "Greek salad with feta cheese and olives",
    description:
      "The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    name: "Bruschetta",
    price: "$5.99",
    image: bruschetta,
    alt: "Freshly prepared bruschetta",
    description:
      "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.",
  },
  {
    name: "Lemon Dessert",
    price: "$4.99",
    image: lemonDessert,
    alt: "Traditional Little Lemon dessert",
    description:
      "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

function Specials() {
  return (
    <section className="specials" id="menu">
      <div className="specials__header">
        <h2 className="specials__title">This Weeks Specials!</h2>
        <Button href="/#menu">Online Menu</Button>
      </div>
      <div className="specials__list">
        {dishes.map((dish) => (
          <SpecialCard key={dish.name} {...dish} />
        ))}
      </div>
    </section>
  );
}

function TestimonialCard({ name, photo, text }) {
  return (
    <article className="testimonial-card">
      <div className="testimonial-card__author">
        <img className="testimonial-card__photo" src={photo} alt="" />
        <h3 className="testimonial-card__name">{name}</h3>
      </div>
      <p
        className="testimonial-card__stars"
        role="img"
        aria-label="5 out of 5 stars"
      >
        ★★★★★
      </p>
      <p>{text}</p>
    </article>
  );
}

const testimonials = [
  {
    name: "Sophia Martinez",
    photo: person1,
    text: "Absolutely amazing experience! The Greek salad was fresh, delicious and full of flavor. I'll definitely come back!",
  },
  {
    name: "James Wilson",
    photo: person2,
    text: "One of the best Mediterranean restaurants in Chicago. Great food, friendly staff and a wonderful atmosphere.",
  },
  {
    name: "Emily Johnson",
    photo: person3,
    text: "The lemon dessert is incredible! It tastes homemade and reminds me of my grandmother's cooking.",
  },
  {
    name: "Michael Brown",
    photo: person4,
    text: "A fantastic place for lunch or dinner. The food is delicious, portions are generous and service is excellent.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials">
      <h2 className="testimonials__title">What do our customers think?</h2>
      <div className="testimonials__list">
        {testimonials.map((item) => (
          <TestimonialCard key={item.name} {...item} />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div>
        <h2 className="about__title">Little Lemon</h2>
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

function Main() {
  return (
    <main>
      <Hero />
      <Specials />
      <Testimonials />
      <About />
    </main>
  );
}

export default Main;
