/* global fetchAPI, submitAPI */
import { useReducer, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "../HomePage/HomePage";
import BookingPage from "../BookingPage/BookingPage";
import ConfirmedBooking from "../ConfirmedBooking/ConfirmedBooking";
import MessagePage from "../MessagePage/MessagePage";
import { readBookings, saveBookings } from "./bookingStorage";
import "./Main.css";

const getTimes = (date) => fetchAPI(date);

export const initializeTimes = () => getTimes(new Date());

export const updateTimes = (state, action) => {
  switch (action.type) {
    case "date_changed":
      return getTimes(new Date(`${action.date}T00:00:00`));
    default:
      return state;
  }
};

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  );

  const [bookingData, setBookingData] = useState(readBookings);
  const navigate = useNavigate();

  const submitForm = (formData) => {
    if (submitAPI(formData)) {
      const updated = [...bookingData, formData];
      setBookingData(updated);
      saveBookings(updated);
      navigate("/confirmed", { state: formData });
    }
  };

  const cancelBooking = (index) => {
    const updated = bookingData.filter((_, i) => i !== index);
    setBookingData(updated);
    saveBookings(updated);
  };

  return (
    <main id="main-content" tabIndex={-1}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={
            <BookingPage
              availableTimes={availableTimes}
              dispatch={dispatch}
              submitForm={submitForm}
              bookingData={bookingData}
              onCancelBooking={cancelBooking}
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route
          path="/order"
          element={
            <MessagePage title="Order Online">
              Online ordering is coming soon.
            </MessagePage>
          }
        />
        <Route
          path="/login"
          element={
            <MessagePage title="Login">Login is coming soon.</MessagePage>
          }
        />
        <Route
          path="*"
          element={
            <MessagePage title="Page not found">
              The page you are looking for does not exist.
            </MessagePage>
          }
        />
      </Routes>
    </main>
  );
}

export default Main;
