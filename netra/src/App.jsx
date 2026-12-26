import { useState, useEffect } from "react";
import "./App.css";

const rovers = [
  { id: "R-01", zone: "Library", battery: 92, temp: 32, distance: 120, speed: 1.2 },
  { id: "R-02", zone: "Admin Block", battery: 78, temp: 35, distance: 95, speed: 0.9 },
  { id: "R-03", zone: "R&D", battery: 65, temp: 38, distance: 100, speed: 1.5 },
  { id: "R-04", zone: "Hostel Gate", battery: 84, temp: 33, distance: 110, speed: 1.1 },
  { id: "R-05", zone: "Food Court", battery: 48, temp: 41, distance: 75, speed: 0.7 },
  { id: "R-06", zone: "Sports Arena", battery: 89, temp: 31, distance: 160, speed: 1.3 }
];

function App() {
  const [search, setSearch] = useState("");
  const [time, setTime] = useState(new Date());
  const [page, setPage] = useState("Dashboard");
  const [missions, setMissions] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const filteredRovers = rovers.filter((rover) =>
    `${rover.id} ${rover.zone}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function dispatchMission() {
    const mission = prompt("Enter mission description:");

    if (mission && mission.trim()) {
      setMissions((previous) => [...previous, mission]);
      alert("Demo mission recorded successfully!");
    }
  }

  return (
    <div className="app">
      <header>
        <div className="brand">
          <div className="logo">N</div>
          <div>
            <h1>NETRA</h1>
            <small>ROBOT MISSION CONTROL</small>
          </div>
        </div>

        <nav>
          {["Dashboard", "Fleet", "Telemetry", "Alerts"].map(
            (item) => (
              <button
                key={item}
                className={page === item ? "active" : ""}
                onClick={() => setPage(item)}
              >
                {item}
              </button>
            )
          )}
        </nav>

        <div className="system">
          <span>● SYSTEM ONLINE</span>
          <strong>{time.toLocaleTimeString()}</strong>
        </div>

        <button className="dispatch" onClick={dispatchMission}>
          + Dispatch Mission
        </button>
      </header>

      <main>
        {page === "Dashboard" && (
          <div className="stats">
            <div className="stat-card">
              <h4>ROVERS ONLINE</h4>
              <h2>6 / 6</h2>
              <p>Active rover units</p>
            </div>

            <div className="stat-card">
              <h4>AVERAGE BATTERY</h4>
              <h2>76%</h2>
              <p>Fleet battery level</p>
            </div>

            <div className="stat-card">
              <h4>MISSIONS RECORDED</h4>
              <h2>{missions.length}</h2>
              <p>Demo mission requests</p>
            </div>

            <div className="stat-card">
              <h4>SYSTEM STATUS</h4>
              <h2 className="online">Online</h2>
              <p>Dashboard operational</p>
            </div>
          </div>
        )}

        {(page === "Dashboard" || page === "Fleet") && (
          <>
            <div className="section-heading">
              <div>
                <h2>Fleet Overview</h2>
                <p>Monitor all campus rover activities.</p>
              </div>

              <span className="monitoring">
                ● DEMO MONITORING
              </span>
            </div>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Fleet Management</h3>
                  <p>Campus rover information</p>
                </div>

                <input
                  type="text"
                  placeholder="Search rover or zone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Rover ID</th>
                      <th>Zone</th>
                      <th>Status</th>
                      <th>Battery</th>
                      <th>Temperature</th>
                      <th>Sonar Distance</th>
                      <th>Speed</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRovers.map((rover) => (
                      <tr key={rover.id}>
                        <td>{rover.id}</td>
                        <td>{rover.zone}</td>
                        <td className="online">Online</td>
                        <td>{rover.battery}%</td>
                        <td>{rover.temp.toFixed(1)}°C</td>
                        <td>{rover.distance} cm</td>
                        <td>{rover.speed} m/s</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {filteredRovers.length === 0 && (
                  <p className="empty">No rovers found.</p>
                )}
              </div>
            </section>
          </>
        )}

        {page === "Telemetry" && (
          <>
            <h2>Rover Telemetry</h2>

            <div className="telemetry-grid">
              {rovers.map((rover) => (
                <div className="stat-card" key={rover.id}>
                  <h3>{rover.id} — {rover.zone}</h3>

                  <p>Battery: {rover.battery}%</p>

                  <div className="battery-track">
                    <div
                      className="battery-fill"
                      style={{ width: `${rover.battery}%` }}
                    />
                  </div>

                  <p>Temperature: {rover.temp}°C</p>
                  <p>Distance: {rover.distance} cm</p>
                  <p>Speed: {rover.speed} m/s</p>
                </div>
              ))}
            </div>
          </>
        )}

        {page === "Alerts" && (
          <section className="panel">
            <h2>System Alerts</h2>

            {rovers
              .filter((rover) => rover.battery < 50)
              .map((rover) => (
                <div className="alert" key={rover.id}>
                  ⚠ {rover.id}: Low battery ({rover.battery}%)
                </div>
              ))}

            {rovers
              .filter((rover) => rover.temp > 40)
              .map((rover) => (
                <div className="alert" key={rover.id}>
                  ⚠ {rover.id}: High temperature ({rover.temp}°C)
                </div>
              ))}

            <h3>Mission History</h3>

            {missions.length === 0 ? (
              <p>No missions recorded.</p>
            ) : (
              missions.map((mission, index) => (
                <p key={index}>
                  Mission {index + 1}: {mission}
                </p>
              ))
            )}
          </section>
        )}

        <footer>
          NETRA © 2026 | Robot Mission Control System
        </footer>
      </main>
    </div>
  );
}

export default App;