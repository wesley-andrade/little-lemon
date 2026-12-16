import { useEffect } from "react";
import BookingForm from "../BookingForm/BookingForm";
import BookingTable from "../BookingTable/BookingTable";
import "./BookingPage.css";

function BookingPage({
  availableTimes,
  dispatch,
  submitForm,
  bookingData,
  onCancelBooking,
}) {
  useEffect(() => {
    document.documentElement.scrollTop = 0;
  }, []);

  return (
    <section className="booking" aria-labelledby="booking-title">
      <h1 id="booking-title" className="booking__title">
        Reserve a Table
      </h1>
      <p>Book your table at Little Lemon Chicago.</p>
      <BookingForm
        availableTimes={availableTimes}
        dispatch={dispatch}
        submitForm={submitForm}
      />
      <BookingTable bookingData={bookingData} onCancel={onCancelBooking} />
    </section>
  );
}

export default BookingPage;
