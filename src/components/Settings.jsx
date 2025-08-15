import React, { useState } from 'react';

const Settings = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(true);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    alert('Settings saved!');
    console.log('Settings:', { notificationsEnabled, darkModeEnabled, emailUpdates });
    // In a real app, send to backend
  };

  return (
    <div className="container card">
      <h2>Account Settings</h2>
      <p>Manage your preferences and account configurations.</p>

      <form onSubmit={handleSaveSettings}>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
            />
            Enable Email Notifications
          </label>
          <p className="setting-description">Receive alerts for new matches, deal updates, and important announcements.</p>
        </div>

        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={darkModeEnabled}
              onChange={(e) => setDarkModeEnabled(e.target.checked)}
            />
            Enable Dark Mode (Coming Soon!)
          </label>
          <p className="setting-description">Switch to a darker theme for a more comfortable viewing experience. (Currently non-functional placeholder)</p>
        </div>

        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={(e) => setEmailUpdates(e.target.checked)}
            />
            Subscribe to Product Updates
          </label>
          <p className="setting-description">Get the latest news, features, and tips from Caprae Capital Partners.</p>
        </div>

        <button type="submit" style={{ marginTop: '20px' }}>Save Settings</button>
      </form>
    </div>
  );
};

export default Settings;
