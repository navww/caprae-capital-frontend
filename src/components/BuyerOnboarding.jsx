import React, { useState } from 'react';

const BuyerOnboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    investmentRange: '',
    industryPreference: '',
    experience: '',
    fundingSource: '',
    locationPreference: '',
    acquisitionTimeline: '',
    riskTolerance: '',
    teamSize: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Buyer Onboarding Submitted! (Check console for data)');
    console.log('Buyer Onboarding Data:', formData);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h3>Step 1: Basic Information</h3>
            <label>
              Your Name:
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </label>
            <label>
              Email:
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </label>
            <button onClick={nextStep}>Next</button>
          </>
        );
      case 2:
        return (
          <>
            <h3>Step 2: Investment Profile</h3>
            <label>
              Desired Investment Range:
              <select name="investmentRange" value={formData.investmentRange} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="< $1M">&lt; $1M</option>
                <option value="$1M - $5M">$1M - $5M</option>
                <option value="$5M - $20M">$5M - $20M</option>
                <option value="> $20M"> $20M</option>
              </select>
            </label>
            <label>
              Preferred Industry:
              <input type="text" name="industryPreference" value={formData.industryPreference} onChange={handleChange} placeholder="e.g., Tech, Healthcare, Manufacturing" required />
            </label>
            <label>
              Acquisition Experience:
              <select name="experience" value={formData.experience} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="None">None</option>
                <option value="Some">Some (1-2 deals)</option>
                <option value="Experienced">Experienced (3+ deals)</option>
              </select>
            </label>
            <button onClick={prevStep}>Previous</button>
            <button onClick={nextStep}>Next</button>
          </>
        );
      case 3:
        return (
          <>
            <h3>Step 3: Financial & Operational Details</h3>
            <label>
              Primary Funding Source:
              <input type="text" name="fundingSource" value={formData.fundingSource} onChange={handleChange} placeholder="e.g., Personal Capital, PE Firm, Bank Loan" required />
            </label>
            <label>
              Geographic Preference:
              <input type="text" name="locationPreference" value={formData.locationPreference} onChange={handleChange} placeholder="e.g., North America, Remote, Specific State/City" />
            </label>
            <label>
              Target Acquisition Timeline:
              <select name="acquisitionTimeline" value={formData.acquisitionTimeline} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="3-6 Months">3-6 Months</option>
                <option value="6-12 Months">6-12 Months</option>
                <option value="12+ Months">12+ Months</option>
              </select>
            </label>
            <label>
              Risk Tolerance:
              <select name="riskTolerance" value={formData.riskTolerance} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </label>
            <label>
              Expected Post-Acquisition Team Size:
              <input type="number" name="teamSize" value={formData.teamSize} onChange={handleChange} placeholder="e.g., 10" />
            </label>
            <button onClick={prevStep}>Previous</button>
            <button type="submit">Submit</button>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container card">
      <h2>Buyer Onboarding Questionnaire</h2>
      <p>Please provide the following information to help us understand your acquisition criteria.</p>
      <form onSubmit={handleSubmit}>
        {renderStep()}
      </form>
      <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--primary-color)' }}>
        Step {step} of 3
      </p>
    </div>
  );
};

export default BuyerOnboarding;
