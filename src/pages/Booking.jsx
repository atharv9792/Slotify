
import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [selectedSlot, setSelectedSlot] = useState(null);

  const slots = [
    { id: 1, name: "A01", status: "available" },
    { id: 2, name: "A02", status: "available" },
    { id: 3, name: "A03", status: "booked" },
    { id: 4, name: "A04", status: "available" },
    { id: 5, name: "A05", status: "booked" },
    { id: 6, name: "A06", status: "available" },
    { id: 7, name: "A07", status: "available" },
    { id: 8, name: "A08", status: "available" },
  ];

  return (
    <div className="booking-page">
      <div className="booking-header">
        <p>RESERVE YOUR SPACE</p>
        <h1>Book Your Parking Slot</h1>
        <span>Select your date, time and preferred parking slot.</span>
      </div>

      <div className="booking-layout">
        <div className="booking-main">
          <div className="booking-card">
            <h2>Booking Details</h2>

            <div className="booking-fields">
              <div>
                <label>Select Date</label>
                <input type="date" />
              </div>

              <div>
                <label>Entry Time</label>
                <input type="time" />
              </div>

              <div>
                <label>Exit Time</label>
                <input type="time" />
              </div>
            </div>
          </div>

          <div className="booking-card">
            <h2>Select Your Slot</h2>

            <div className="slot-legend">
              <span>🟢 Available</span>
              <span>🔴 Booked</span>
              <span>🟣 Selected</span>
            </div>

            <div className="slot-grid">
              {slots.map((slot) => (
                <button
                  key={slot.id}
                  disabled={slot.status === "booked"}
                  className={`parking-slot ${
                    slot.status === "booked"
                      ? "booked"
                      : selectedSlot === slot.id
                      ? "selected"
                      : "available"
                  }`}
                  onClick={() => setSelectedSlot(slot.id)}
                >
                  {slot.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <h2>Booking Summary</h2>

          <p>Parking Location</p>
          <h3>City Center Parking</h3>

          <p>Selected Slot</p>
          <h3>{selectedSlot ? `A0${selectedSlot}` : "Not selected"}</h3>

          <div className="summary-price">
            <span>Estimated Price</span>
            <strong>₹40/hour</strong>
          </div>

          <button disabled={!selectedSlot}>
            Confirm Booking
          </button>
        </div>
      </div>
    </div>
  );
}

export default Booking;
