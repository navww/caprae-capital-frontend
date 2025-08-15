import React, { useState } from 'react';
import BuyerProfileCard from './BuyerProfileCard';

const BuyerProfiles = () => {
  const [buyers, setBuyers] = useState([
    {
      id: '1',
      name: 'Alice Johnson',
      investmentRange: '$1M - $5M',
      industryPreference: 'Tech, SaaS',
      experience: 'Experienced (3+ deals)',
      locationPreference: 'Remote, North America',
    },
    {
      id: '2',
      name: 'Bob Williams',
      investmentRange: '$5M - $20M',
      industryPreference: 'Healthcare, Biotech',
      experience: 'Some (1-2 deals)',
      locationPreference: 'East Coast, USA',
    },
    {
      id: '3',
      name: 'Charlie Brown',
      investmentRange: '< $1M',
      industryPreference: 'Retail, E-commerce',
      experience: 'None',
      locationPreference: 'Midwest, USA',
    },
    {
      id: '4',
      name: 'Diana Prince',
      investmentRange: '$20M+',
      industryPreference: 'Manufacturing, Logistics',
      experience: 'Experienced (5+ deals)',
      locationPreference: 'Global',
    },
  ]);

  const handleAccept = (id) => {
    alert(`Buyer ${id} accepted!`);
    setBuyers(buyers.filter(buyer => buyer.id !== id));
  };

  const handleReject = (id) => {
    alert(`Buyer ${id} rejected.`);
    setBuyers(buyers.filter(buyer => buyer.id !== id));
  };

  return (
    <div className="container">
      <h2>Buyer Profiles for Your Review</h2>
      <p>Review potential buyers and decide who you'd like to connect with. Remember, sellers initiate contact on Caprae Capital.</p>
      <div className="buyer-profiles-grid">
        {buyers.length > 0 ? (
          buyers.map(buyer => (
            <BuyerProfileCard
              key={buyer.id}
              buyer={buyer}
              onAccept={handleAccept}
              onReject={handleReject}
            />
          ))
        ) : (
          <p className="no-profiles-message">No new buyer profiles at the moment. Check back later!</p>
        )}
      </div>
    </div>
  );
};

export default BuyerProfiles;
