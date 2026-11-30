
import React from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import PortfolioSections from "./components/PortfolioSections";
import RightPanel from "./components/RightPanel";
import "./App.css";

function App() {
  return (
    <div className="portfolio">
      <Sidebar />

      <main className="main-area">
        <Navbar />
        <PortfolioSections />
      </main>

      <RightPanel />
    </div>
  );
}

export default App;



