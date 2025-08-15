import React from 'react';
import { Link } from 'react-router-dom';

const BuyerProfileCard = ({ buyer, onAccept, onReject }) => {
  return (
    <div className="card buyer-profile-card">
      <h3>{buyer.name}</h3>
      <p><strong>Investment Range:</strong> {buyer.investmentRange}</p>
      <p><strong>Industry Preference:</strong> {buyer.industryPreference}</p>
      <p><strong>Acquisition Experience:</strong> {buyer.experience}</p>
      <p><strong>Location Preference:</strong> {buyer.locationPreference}</p>
      <div className="card-actions">
        <button className="accept-button" onClick={() => onAccept(buyer.id)}>Accept</button>
        <button className="reject-button" onClick={() => onReject(buyer.id)}>Reject</button>
        <Link to={`/full-buyer-profile/${buyer.id}`} className="view-details-button">View Details</Link>
      </div>
    </div>
  );
};

export default BuyerProfileCard;
