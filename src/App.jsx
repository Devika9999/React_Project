import React from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import AdminModule from "./components/AdminModule";
import UserDashboard from "./components/UserDashboard";
import CalendarView from "./components/CalendarView";
const App = () => {
  return (
    <Router>
      <nav>
        <ul>
          <li><Link to="/admin">Admin</Link></li>
          <li><Link to="/dashboard">Dashboard</Link></li>
          <li><Link to="/calendar">Calendar</Link></li>
        </ul>
      </nav>
      <Routes>
        <Route path="/admin" element={<AdminModule />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/calendar" element={<CalendarView />} />
      </Routes>
    </Router>
  );
};

export default App;
