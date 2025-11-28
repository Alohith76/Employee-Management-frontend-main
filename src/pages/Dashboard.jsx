import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const uname = localStorage.getItem("username");
    if (!token) navigate("/");
    else setUsername(uname);
  }, []);

  return (
    <div className="dashboard-grid">
      <header className="header"> Welcome to Employee Management System Dashboard</header>
      <aside className="sidebar">
        <h3>Menu</h3>
        <ul>
          <li>Total Employees</li>
          <li>Departments</li>
          <li>Today’s Attendance</li>
          <li>Leave Requests</li>
          <li>Salary Overview</li>
          <li>Recent Activities</li>
        </ul>
      </aside>
      <main className="content">
        <h2>Hello, {username}</h2>
        <p>Manage your rental cars and customers easily.</p>
        <div className="cards">
          <div className="card">Employee Report: 42</div>
          <div className="card">Attendance Report: 18</div>
          <div className="card">🧑‍🤝‍🧑 Registered Users: 120</div>
          <div className="card">💰 Salary Report: ₹5.8L</div>
        </div>
      </main>
    </div>
  );
}
