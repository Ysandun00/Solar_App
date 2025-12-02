// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FormPage from "./components/CustomerForm";
import CustomerTable from "./components/Table";
import UpcomingServicesTable from "./components/notification";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      {/* Navbar will appear on all pages */}
      <Navbar />

      {/* Main content */}
              <div style={{ 
          paddingTop: "70px",   // height of navbar
          paddingBottom: "60px", // height of footer
          minHeight: "100vh"     // full viewport height
        }}>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/table" element={<CustomerTable />} />
          <Route path="/notice" element={<UpcomingServicesTable />} />
        </Routes>
      </div>

      {/* Footer will appear on all pages */}
      <Footer />
    </Router>
  );
}

export default App;
