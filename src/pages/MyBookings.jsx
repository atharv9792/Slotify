import "./MyBookings.css";

function MyBookings() {
  const bookings = [
    {
      id: "SLT1001",
      location: "City Center Parking",
      slot: "A01",
      date: "05 Dec 2026",
      time: "10:00 AM - 12:00 PM",
      amount: 80,
      status: "Confirmed",
    },
    {
      id: "SLT1002",
      location: "Phoenix Mall Parking",
      slot: "B04",
      date: "07 Dec 2026",
      time: "02:00 PM - 04:00 PM",
      amount: 100,
      status: "Cancelled",
    },
  ];

  return (
    <div className="my-bookings-page">
      <div className="my-bookings-header">
        <p>YOUR RESERVATIONS</p>
        <h1>My Bookings</h1>
        <span>Manage and track your parking reservations.</span>
      </div>

      <div className="bookings-list">
        {bookings.map((booking) => (
          <div className="booking-history-card" key={booking.id}>
            <div className="booking-history-top">
              <div>
                <p>BOOKING REFERENCE</p>
                <h3>{booking.id}</h3>
              </div>

              <span className={`booking-status ${booking.status.toLowerCase()}`}>
                {booking.status}
              </span>
            </div>

            <div className="booking-history-details">
              <div>
                <span>Parking Location</span>
                <strong>{booking.location}</strong>
              </div>

              <div>
                <span>Parking Slot</span>
                <strong>{booking.slot}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{booking.date}</strong>
              </div>

              <div>
                <span>Parking Duration</span>
                <strong>{booking.time}</strong>
              </div>

              <div>
                <span>Amount</span>
                <strong>₹{booking.amount}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MyBookings;