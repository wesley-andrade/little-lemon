import { useEffect, useState } from "react";
import {
  MIN_GUESTS,
  MAX_GUESTS,
  getToday,
  validateBooking,
} from "./validation";
import "./BookingForm.css";

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const [date, setDate] = useState(getToday);
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(1);
  const [occasion, setOccasion] = useState("Birthday");
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (!availableTimes.includes(time)) {
      setTime(availableTimes[0] ?? "");
    }
  }, [availableTimes, time]);

  const errors = validateBooking({ date, time, guests });
  const guestsNumber = Number(guests);
  const isValid = Object.keys(errors).length === 0;

  const touch = (field) => setTouched((prev) => ({ ...prev, [field]: true }));
  const showError = (field) => touched[field] && errors[field];

  const handleDateChange = (e) => {
    setDate(e.target.value);
    touch("date");
    dispatch({ type: "date_changed", date: e.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid) return;
    submitForm({ date, time, guests: guestsNumber, occasion });
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="On Click"
    >
      <label htmlFor="res-date">Choose date</label>
      <input
        type="date"
        id="res-date"
        min={getToday()}
        value={date}
        onChange={handleDateChange}
        onBlur={() => touch("date")}
        aria-invalid={Boolean(showError("date"))}
        aria-describedby="res-date-error"
        required
      />
      <p id="res-date-error" className="booking-form__error" role="alert">
        {showError("date")}
      </p>

      <label htmlFor="res-time">Choose time</label>
      <select
        id="res-time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        aria-invalid={Boolean(date && errors.time)}
        aria-describedby="res-time-error"
        required
      >
        {availableTimes.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <p id="res-time-error" className="booking-form__error" role="alert">
        {date && errors.time}
      </p>

      <label htmlFor="guests">Number of guests</label>
      <input
        type="number"
        id="guests"
        placeholder="1"
        min={MIN_GUESTS}
        max={MAX_GUESTS}
        step="1"
        value={guests}
        onChange={(e) => {
          setGuests(e.target.value);
          touch("guests");
        }}
        onBlur={() => touch("guests")}
        aria-invalid={Boolean(showError("guests"))}
        aria-describedby="guests-hint guests-error"
        required
      />
      <p id="guests-hint" className="booking-form__hint">
        Up to {MAX_GUESTS} guests per booking.
      </p>
      <p id="guests-error" className="booking-form__error" role="alert">
        {showError("guests")}
      </p>

      <label htmlFor="occasion">Occasion</label>
      <select
        id="occasion"
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
        required
      >
        <option>Birthday</option>
        <option>Anniversary</option>
      </select>

      <input type="submit" value="Make Your reservation" disabled={!isValid} />
    </form>
  );
}

export default BookingForm;
