import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const FullBuyerProfile = () => {
  const { id } = useParams();
  const [buyer, setBuyer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const mockBuyers = [
    {
      id: '1',
      name: 'Alice Johnson',
      email: 'alice.j@example.com',
      investmentRange: '$1M - $5M',
      industryPreference: 'Tech, SaaS',
      experience: 'Experienced (3+ deals)',
      fundingSource: 'Personal Capital, Angel Investors',
      locationPreference: 'Remote, North America',
      acquisitionTimeline: '3-6 Months',
      riskTolerance: 'Medium',
      teamSize: 15,
      bio: 'Experienced entrepreneur with a passion for disruptive technology. Looking for a SaaS business with strong recurring revenue and growth potential.',
      pastAcquisitions: [
        { name: 'Innovate Solutions', year: 2020, industry: 'Software' },
        { name: 'Digital Dynamics', year: 2022, industry: 'Marketing Tech' },
      ],
      skills: ['Strategic Planning', 'Financial Modeling', 'Team Leadership'],
    },
    {
      id: '2',
      name: 'Bob Williams',
      email: 'bob.w@example.com',
      investmentRange: '$5M - $20M',
      industryPreference: 'Healthcare, Biotech',
      experience: 'Some (1-2 deals)',
      fundingSource: 'Private Equity Firm',
      locationPreference: 'East Coast, USA',
      acquisitionTimeline: '6-12 Months',
      riskTolerance: 'Low',
      teamSize: 50,
      bio: 'Representing a private equity firm focused on acquiring stable, profitable businesses in the healthcare sector. Seeking established companies with strong market positions.',
      pastAcquisitions: [
        { name: 'MediCare Services', year: 2021, industry: 'Healthcare' },
      ],
      skills: ['Due Diligence', 'Negotiation', 'Market Analysis'],
    },
  ];

  useEffect(() => {
    setLoading(true);
    const foundBuyer = mockBuyers.find(b => b.id === id);
    if (foundBuyer) {
      setBuyer(foundBuyer);
      setError(null);
    } else {
      setError('Buyer not found.');
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return <div className="container card">Loading buyer profile...</div>;
  }

  if (error) {
    return <div className="container card error-message">{error}</div>;
  }

  if (!buyer) {
    return <div className="container card">No buyer data available.</div>;
  }

  return (
    <div className="container card full-buyer-profile">
      <Link to="/buyer-profiles" className="back-button">&larr; Back to Buyer Profiles</Link>
      <h2>{buyer.name}'s Profile</h2>
      <p className="profile-bio">{buyer.bio}</p>

      <div className="profile-section">
        <h3>Contact Information</h3>
        <p><strong>Email:</strong> {buyer.email}</p>
      </div>

      <div className="profile-section">
        <h3>Investment Criteria</h3>
        <p><strong>Investment Range:</strong> {buyer.investmentRange}</p>
        <p><strong>Preferred Industry:</strong> {buyer.industryPreference}</p>
        <p><strong>Acquisition Experience:</strong> {buyer.experience}</p>
        <p><strong>Primary Funding Source:</strong> {buyer.fundingSource}</p>
        <p><strong>Geographic Preference:</strong> {buyer.locationPreference}</p>
        <p><strong>Target Acquisition Timeline:</strong> {buyer.acquisitionTimeline}</p>
        <p><strong>Risk Tolerance:</strong> {buyer.riskTolerance}</p>
        <p><strong>Expected Post-Acquisition Team Size:</strong> {buyer.teamSize}</p>
      </div>

      {buyer.pastAcquisitions && buyer.pastAcquisitions.length > 0 && (
        <div className="profile-section">
          <h3>Past Acquisitions</h3>
          <ul>
            {buyer.pastAcquisitions.map((acq, index) => (
              <li key={index}>{acq.name} ({acq.year}) - {acq.industry}</li>
            ))}
          </ul>
        </div>
      )}

      {buyer.skills && buyer.skills.length > 0 && (
        <div className="profile-section">
          <h3>Key Skills</h3>
          <div className="skills-list">
            {buyer.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FullBuyerProfile;
