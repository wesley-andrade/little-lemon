/* global fetchAPI, submitAPI */
import { useReducer, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "../HomePage/HomePage";
import BookingPage from "../BookingPage/BookingPage";
import ConfirmedBooking from "../ConfirmedBooking/ConfirmedBooking";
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
      navigate("/confirmed");
    }
  };

  return (
    <main>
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
            />
          }
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </main>
  );
}

export default Main;
