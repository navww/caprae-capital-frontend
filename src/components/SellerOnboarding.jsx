import React, { useState } from 'react';

const SellerOnboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: '',
    contactEmail: '',
    industry: '',
    revenueRange: '',
    profitability: '',
    reasonForSelling: '',
    employeeCount: '',
    assets: '',
    liabilities: '',
    legalIssues: '',
    idealBuyerProfile: '',
    postSaleInvolvement: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Seller Onboarding Submitted! (Check console for data)');
    console.log('Seller Onboarding Data:', formData);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <h3>Step 1: Business Basics</h3>
            <label>
              Business Name:
              <input type="text" name="businessName" value={formData.businessName} onChange={handleChange} required />
            </label>
            <label>
              Contact Email:
              <input type="email" name="contactEmail" value={formData.contactEmail} onChange={handleChange} required />
            </label>
            <label>
              Industry:
              <input type="text" name="industry" value={formData.industry} onChange={handleChange} placeholder="e.g., SaaS, Retail, Consulting" required />
            </label>
            <button onClick={nextStep}>Next</button>
          </>
        );
      case 2:
        return (
          <>
            <h3>Step 2: Financial Overview</h3>
            <label>
              Annual Revenue Range:
              <select name="revenueRange" value={formData.revenueRange} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="&lt; $500K">&lt; $500K</option>
                <option value="$500K - $2M">$500K - $2M</option>
                <option value="$2M - $10M">$2M - $10M</option>
                <option value="> $10M"> $10M</option>
              </select>
            </label>
            <label>
              Profitability:
              <select name="profitability" value={formData.profitability} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="Profitable">Profitable</option>
                <option value="Breaking Even">Breaking Even</option>
                <option value="Loss-Making">Loss-Making</option>
              </select>
            </label>
            <label>
              Primary Reason for Selling:
              <textarea name="reasonForSelling" value={formData.reasonForSelling} onChange={handleChange} rows="4" placeholder="e.g., Retirement, New Venture, Health Reasons" required></textarea>
            </label>
            <button onClick={prevStep}>Previous</button>
            <button onClick={nextStep}>Next</button>
          </>
        );
      case 3:
        return (
          <>
            <h3>Step 3: Operational & Strategic</h3>
            <label>
              Number of Employees:
              <input type="number" name="employeeCount" value={formData.employeeCount} onChange={handleChange} required />
            </label>
            <label>
              Key Assets (briefly describe):
              <textarea name="assets" value={formData.assets} onChange={handleChange} rows="4" placeholder="e.g., Intellectual Property, Real Estate, Equipment" required></textarea>
            </label>
            <label>
              Key Liabilities (briefly describe):
              <textarea name="liabilities" value={formData.liabilities} onChange={handleChange} rows="4" placeholder="e.g., Outstanding Debts, Leases, Contracts" required></textarea>
            </label>
            <label>
              Any current or pending legal issues?
              <select name="legalIssues" value={formData.legalIssues} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="No">No</option>
                <option value="Yes">Yes</option>
              </select>
            </label>
            <label>
              Ideal Buyer Profile:
              <textarea name="idealBuyerProfile" value={formData.idealBuyerProfile} onChange={handleChange} rows="4" placeholder="e.g., Strategic Acquirer, Individual Entrepreneur, Family Office" />
            </label>
            <label>
              Desired Post-Sale Involvement:
              <select name="postSaleInvolvement" value={formData.postSaleInvolvement} onChange={handleChange} required>
                <option value="">Select...</option>
                <option value="None">None</option>
                <option value="Short-term Transition">Short-term Transition (1-3 months)</option>
                <option value="Long-term Advisory">Long-term Advisory</option>
              </select>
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
      <h2>Seller Onboarding Questionnaire</h2>
      <p>Please provide detailed information about your business to attract the right buyers.</p>
      <form onSubmit={handleSubmit}>
        {renderStep()}
      </form>
      <p style={{ marginTop: '20px', textAlign: 'center', color: 'var(--primary-color)' }}>
        Step {step} of 3
      </p>
    </div>
  );
};

export default SellerOnboarding;
