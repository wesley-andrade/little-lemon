import { formatDate } from "./formatDate";
import "./BookingTable.css";

function BookingTable({ bookingData, onCancel }) {
  return (
    <section className="booking-table" aria-labelledby="bookings-title">
      <h2 id="bookings-title" className="booking-table__title">
        Your bookings
      </h2>
      {bookingData.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="booking-table__scroll">
          <table aria-labelledby="bookings-title">
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Time</th>
                <th scope="col">Guests</th>
                <th scope="col">Occasion</th>
                <th scope="col">
                  <span className="visually-hidden">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {bookingData.map((booking, index) => (
                <tr key={index}>
                  <td>{formatDate(booking.date)}</td>
                  <td>{booking.time}</td>
                  <td>{booking.guests}</td>
                  <td>{booking.occasion}</td>
                  <td>
                    <button
                      type="button"
                      className="booking-table__cancel"
                      onClick={() => onCancel(index)}
                      aria-label={`Cancel booking on ${formatDate(
                        booking.date,
                      )} at ${booking.time}`}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default BookingTable;
