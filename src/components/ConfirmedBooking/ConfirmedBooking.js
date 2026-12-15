import { Link } from "react-router-dom";
import "./ConfirmedBooking.css";

function ConfirmedBooking() {
  return (
    <section className="confirmed">
      <h1 className="confirmed__title">Booking confirmed!</h1>
      <p>Your table at Little Lemon Chicago is reserved. See you soon!</p>
      <Link to="/" className="confirmed__link">
        Back to home
      </Link>
    </section>
  );
}

export default ConfirmedBooking;
