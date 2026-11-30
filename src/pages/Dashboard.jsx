
import "./Dashboard.css";

function Dashboard() {
  const stats = [
    {
      id: 1,
      title: "Total Locations",
      value: "12",
      description: "Registered parking locations",
    },
    {
      id: 2,
      title: "Total Parking Slots",
      value: "240",
      description: "Across all locations",
    },
    {
      id: 3,
      title: "Active Bookings",
      value: "86",
      description: "Currently confirmed bookings",
    },
    {
      id: 4,
      title: "Available Slots",
      value: "154",
      description: "Currently available",
    },
  ];

  const recentBookings = [
    {
      id: "SLT1001",
      user: "Rahul Sharma",
      location: "City Center Parking",
      slot: "A01",
      status: "Confirmed",
    },
    {
      id: "SLT1002",
      user: "Priya Patil",
      location: "Phoenix Mall Parking",
      slot: "B04",
      status: "Cancelled",
    },
    {
      id: "SLT1003",
      user: "Amit Kulkarni",
      location: "Railway Station Parking",
      slot: "C02",
      status: "Confirmed",
    },
  ];

  return (
    <div className="dashboard-page">

      <div className="dashboard-header">
        <div>
          <p>ADMIN PANEL</p>
          <h1>Dashboard Overview</h1>
          <span>Monitor your parking management system.</span>
        </div>
      </div>

      <div className="dashboard-stats">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.id}>
            <p>{stat.title}</p>
            <h2>{stat.value}</h2>
            <span>{stat.description}</span>
          </div>
        ))}
      </div>

      <div className="recent-bookings">
        <div className="recent-bookings-header">
          <h2>Recent Bookings</h2>
          <span>Latest reservation activity</span>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Location</th>
                <th>Slot</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td>{booking.id}</td>
                  <td>{booking.user}</td>
                  <td>{booking.location}</td>
                  <td>{booking.slot}</td>
                  <td>
                    <span
                      className={`dashboard-status ${booking.status.toLowerCase()}`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
