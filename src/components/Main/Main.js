import { Routes, Route } from "react-router-dom";
import HomePage from "../HomePage/HomePage";
import BookingPage from "../BookingPage/BookingPage";
import "./Main.css";

function Main() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </main>
  );
}

export default Main;
