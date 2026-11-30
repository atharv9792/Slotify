import "./Locations.css";
import { Link } from "react-router-dom";

function Locations() {
  const locations = [
    {
      id: 1,
      name: "City Center Parking",
      address: "Near Main Market, Pune",
      price: 40,
      available: 12,
    },
    {
      id: 2,
      name: "Phoenix Mall Parking",
      address: "Viman Nagar, Pune",
      price: 50,
      available: 8,
    },
    {
      id: 3,
      name: "Railway Station Parking",
      address: "Pune Railway Station",
      price: 30,
      available: 5,
    },
  ];

  return (
    <div className="locations-page">

      <div className="locations-header">
        <p>FIND YOUR SPACE</p>
        <h1>Explore Parking Locations</h1>
        <span>
          Choose a convenient parking location for your journey.
        </span>
      </div>

      <div className="locations-grid">
        {locations.map((location) => (
          <div className="parking-card" key={location.id}>

            <div className="parking-card-image">
              P
            </div>

            <div className="parking-card-content">
              <h2>{location.name}</h2>

              <p>{location.address}</p>

              <div className="parking-card-details">
                <span>₹{location.price}/hour</span>
                <span>{location.available} Slots Available</span>
              </div>

              <Link to="/booking" className="view-slots-btn">
               View Slots
              </Link>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Locations;