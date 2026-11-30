import "./home-style.css";

function Home() {
  return (
    <div className="home">

      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">SMART PARKING MADE SIMPLE</p>

          <h1>
            Find Your Perfect
            <span> Parking Spot</span>
          </h1>

          <p className="hero-description">
            Book your parking space in advance.
            Save time, avoid traffic, and park stress-free.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn">
              Explore Parking
            </button>

            <button className="learn-btn">
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-card">
          <h2>Find Parking</h2>
          <p>Where would you like to park?</p>

          <input
            type="text"
            placeholder="Enter location"
          />

          <input type="date" />

          <button>Search Parking</button>
        </div>
      </section>

    </div>
  );
}

export default Home;