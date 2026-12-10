import { useEffect } from "react";
import "./BookingPage.css";

function BookingPage() {
  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, []);

  return (
    <section className="booking">
      <h1 className="booking__title">Reserve a Table</h1>
      <p>Book your table at Little Lemon Chicago.</p>
    </section>
  );
}

export default BookingPage;
