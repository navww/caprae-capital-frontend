import React from 'react';
import './App.css'; // Keep this for potential future app-specific styles, though currently empty
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BuyerOnboarding from './components/BuyerOnboarding';
import SellerOnboarding from './components/SellerOnboarding';
import BuyerProfiles from './components/BuyerProfiles';
import FullBuyerProfile from './components/FullBuyerProfile';
import AcquisitionProcess from './components/AcquisitionProcess';
import Settings from './components/Settings';
import Profile from './components/Profile';

// Placeholder Components (will be replaced later)
const Home = () => (
  <div className="container card">
    <h2>Welcome to Caprae Capital Partners</h2>
    <p>Connecting business buyers and sellers, flipping the traditional approach.</p>
    <p>Sellers initiate contact with buyers, and we guide both parties through the acquisition process.</p>
    <p>Explore the platform using the navigation above.</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="app-container">
        <header className="header">
          <div className="container">
            <h1 className="logo"><Link to="/">Caprae Capital</Link></h1>
            <nav className="navigation">
              <ul>
                <li><Link to="/buyer-onboarding">Buyer Onboarding</Link></li>
                <li><Link to="/seller-onboarding">Seller Onboarding</Link></li>
                <li><Link to="/buyer-profiles">Buyer Profiles</Link></li>
                <li><Link to="/acquisition-process">Acquisition Process</Link></li>
                <li><Link to="/settings">Settings</Link></li>
                <li><Link to="/profile">Profile</Link></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/buyer-onboarding" element={<BuyerOnboarding />} />
            <Route path="/seller-onboarding" element={<SellerOnboarding />} />
            <Route path="/buyer-profiles" element={<BuyerProfiles />} />
            <Route path="/full-buyer-profile/:id" element={<FullBuyerProfile />} /> {/* Dynamic route for expanded profile */}
            <Route path="/acquisition-process" element={<AcquisitionProcess />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        <footer className="footer">
          <div className="container">
            <p>&copy; 2025 Caprae Capital Partners. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
