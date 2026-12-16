import { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { formatDate } from "../BookingTable/formatDate";
import "./ConfirmedBooking.css";

function ConfirmedBooking() {
  const titleRef = useRef(null);
  const booking = useLocation().state;

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  return (
    <section className="confirmed" aria-labelledby="confirmed-title">
      <h1
        id="confirmed-title"
        className="confirmed__title"
        ref={titleRef}
        tabIndex={-1}
      >
        Booking confirmed!
      </h1>
      <p>Your table at Little Lemon Chicago is reserved. See you soon!</p>
      {booking && (
        <p className="confirmed__details">
          {formatDate(booking.date)} at {booking.time} · {booking.guests}{" "}
          {booking.guests === 1 ? "guest" : "guests"} · {booking.occasion}
        </p>
      )}
      <Link to="/booking" className="confirmed__link">
        Make another booking
      </Link>
    </section>
  );
}

export default ConfirmedBooking;
