import React, { useState, useEffect } from 'react';

const Profile = () => {
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    userType: 'Seller', // or 'Buyer'
    company: 'Acme Corp',
    phone: '555-123-4567',
    bio: 'Experienced business owner looking to sell a successful SaaS company.',
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    console.log('Fetching user profile data...');
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    alert('Profile saved!');
    console.log('Saved Profile Data:', profileData);
    setIsEditing(false);
  };

  return (
    <div className="container card">
      <h2>My Profile</h2>
      <p>View and manage your personal and professional information.</p>

      {!isEditing ? (
        <div className="profile-view">
          <p><strong>Name:</strong> {profileData.firstName} {profileData.lastName}</p>
          <p><strong>User Type:</strong> {profileData.userType}</p>
          <p><strong>Company:</strong> {profileData.company}</p>
          <p><strong>Phone:</strong> {profileData.phone}</p>
          <p><strong>Bio:</strong> {profileData.bio}</p>
          <button onClick={() => setIsEditing(true)}>Edit Profile</button>
        </div>
      ) : (
        <form onSubmit={handleSave} className="profile-edit-form">
          <label>
            First Name:
            <input type="text" name="firstName" value={profileData.firstName} onChange={handleChange} required />
          </label>
          <label>
            Last Name:
            <input type="text" name="lastName" value={profileData.lastName} onChange={handleChange} required />
          </label>
          <label>
            User Type:
            <select name="userType" value={profileData.userType} onChange={handleChange} required>
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
            </select>
          </label>
          <label>
            Company:
            <input type="text" name="company" value={profileData.company} onChange={handleChange} />
          </label>
          <label>
            Phone:
            <input type="text" name="phone" value={profileData.phone} onChange={handleChange} />
          </label>
          <label>
            Bio:
            <textarea name="bio" value={profileData.bio} onChange={handleChange} rows="4"></textarea>
          </label>
          <div className="profile-actions">
            <button type="submit">Save Changes</button>
            <button type="button" onClick={() => setIsEditing(false)} className="cancel-button">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Profile;
