import restaurantFood from "../assets/restauranfood.jpg";
import greekSalad from "../assets/greekSalad.jpg";
import bruschetta from "../assets/bruschetta.svg";
import lemonDessert from "../assets/lemonDessert.jpg";
import dishIcon from "../assets/dishIcon.svg";
import person1 from "../assets/person1.jpg";
import person2 from "../assets/person2.jpg";
import person3 from "../assets/person3.jpg";
import person4 from "../assets/person4.jpg";
import restaurant from "../assets/restaurant.jpg";
import restaurantChef from "../assets/restaurantChef.jpg";

function Main() {
  return (
    <main>
      <section>
        <div>
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>

          <p>
            We are a family owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>

          <a href="/reservations">Reserve a Table</a>
        </div>
        <div>
          <img
            src={restaurantFood}
            alt="Mediterranean food served at Little Lemon"
          />
        </div>
      </section>

      <section>
        <div>
          <h2>Special Made For All People</h2>
          <a href="/menu">Online Menu</a>
        </div>

        <article>
          <img src={greekSalad} alt="Greek salad with feta cheese and olives" />
          <h3>Greek Salad</h3>
          <p>$12.99</p>

          <p>
            The famous Greek salad of crispy lettuce, peppers, olives and our
            Chicago style feta cheese, garnished with crunchy garlic and
            rosemary croutons.
          </p>

          <a href="/order">Order a delivery</a>
          <img src={dishIcon} alt="" />
        </article>
        <article>
          <img src={bruschetta} alt="Freshly prepared bruschetta" />
          <h3>Bruschetta</h3>
          <p>$5.99</p>

          <p>
            Our Bruschetta is made from grilled bread that has been smeared with
            garlic and seasoned with salt and olive oil.
          </p>

          <a href="/order">Order a delivery</a>
          <img src={dishIcon} alt="" />
        </article>
        <article>
          <img src={lemonDessert} alt="Traditional Little Lemon dessert" />
          <h3>Lemon Dessert</h3>
          <p>$4.99</p>

          <p>
            This comes straight from grandma's recipe book, every last
            ingredient has been sourced and is as authentic as can be imagined.
          </p>

          <a href="/order">Order a delivery</a>
          <img src={dishIcon} alt="" />
        </article>
      </section>

      <section>
        <h2>What Do Our Customers Say About Us?</h2>

        <article>
          <div>
            <img src={person1} alt="Sophia Martinez" />
            <h3>Sophia Martinez</h3>
          </div>
          <div>
            <p aria-label="5 out of 5 stars">★★★★★</p>
            <p>
              Absolutely amazing experience! The Greek salad was fresh,
              delicious and full of flavor. I'll definitely come back!
            </p>
          </div>
        </article>
        <article>
          <div>
            <img src={person2} alt="James Wilson" />
            <h3>James Wilson</h3>
          </div>
          <div>
            <p aria-label="5 out of 5 stars">★★★★★</p>
            <p>
              One of the best Mediterranean restaurants in Chicago. Great food,
              friendly staff and a wonderful atmosphere.
            </p>
          </div>
        </article>
        <article>
          <div>
            <img src={person3} alt="Emily Johnson" />
            <h3>Emily Johnson</h3>
          </div>
          <div>
            <p aria-label="5 out of 5 stars">★★★★★</p>
            <p>
              The lemon dessert is incredible! It tastes homemade and reminds me
              of my grandmother's cooking.
            </p>
          </div>
        </article>
        <article>
          <div>
            <img src={person4} alt="Michael Brown" />
            <h3>Michael Brown</h3>
          </div>
          <div>
            <p aria-label="5 out of 5 stars">★★★★★</p>
            <p>
              A fantastic place for lunch or dinner. The food is delicious,
              portions are generous and service is excellent.
            </p>
          </div>
        </article>
      </section>

      <section>
        <div>
          <h2>Little Lemon</h2>
          <h3>Chicago</h3>

          <p>
            Little Lemon Chicago is a family owned Mediterranean restaurant
            located in the heart of the city. The restaurant is run by brothers
            Mario and Adrian, who have always had a passion for cooking and
            serving delicious food. Growing up in a Mediterranean household, the
            brothers were exposed to traditional recipes from an early age, and
            they decided to bring those recipes to the masses with a modern
            twist. At Little Lemon, you can expect to find a menu full of
            classic dishes with a creative twist that makes them stand out from
            the rest. Whether you're looking for a quick lunch or a leisurely
            dinner, Little Lemon Chicago is the perfect place to indulge in a
            delicious meal in a cozy and welcoming atmosphere.
          </p>
        </div>
        <div>
          <img src={restaurant} alt="Interior of the Little Lemon restaurant" />

          <img src={restaurantChef} alt="Chef preparing food at Little Lemon" />
        </div>
      </section>
    </main>
  );
}

export default Main;
