import "./BookingTable.css";

function BookingTable({ bookingData }) {
  return (
    <section className="booking-table">
      <h2 className="booking-table__title">Your bookings</h2>
      {bookingData.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <div className="booking-table__scroll">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Guests</th>
                <th>Occasion</th>
              </tr>
            </thead>
            <tbody>
              {bookingData.map((booking, index) => (
                <tr key={index}>
                  <td>{booking.date}</td>
                  <td>{booking.time}</td>
                  <td>{booking.guests}</td>
                  <td>{booking.occasion}</td>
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
