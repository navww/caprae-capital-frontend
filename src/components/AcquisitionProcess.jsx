import React, { useState } from 'react';

const AcquisitionProcess = () => {
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    {
      id: 1,
      title: 'Match & Introduction',
      description: 'Once a seller accepts a buyer profile, an introduction is facilitated. Our platform provides secure messaging and initial call scheduling tools.',
      frictionPoints: [
        'Initial contact awkwardness',
        'Scheduling difficulties',
      ],
      solutions: [
        'Pre-drafted introduction templates for sellers.',
        'Integrated calendar for easy scheduling with automated reminders.',
        'Secure in-app messaging with read receipts.',
      ],
    },
    {
      id: 2,
      title: 'Information Exchange & Due Diligence',
      description: 'Buyers request and sellers provide necessary financial and operational documents. This phase is critical for valuation and risk assessment.',
      frictionPoints: [
        'Disorganized document sharing',
        'Difficulty analyzing complex financial data',
        'Trust and confidentiality concerns',
      ],
      solutions: [
        'Secure document vault with version control and access permissions.',
        'AI-Powered Financial Document Analyzer & Summarizer: Upload financial statements (P&L, Balance Sheet, Cash Flow) for automated analysis, key metric extraction, and risk flagging. Provides a concise summary and highlights anomalies.',
        'NDA management and e-signature integration.',
      ],
    },
    {
      id: 3,
      title: 'Negotiation & Letter of Intent (LOI)',
      description: 'Parties negotiate terms and formalize their intent to proceed with a Letter of Intent.',
      frictionPoints: [
        'Lack of standardized LOI templates',
        'Inefficient negotiation tracking',
        'Legal complexities',
      ],
      solutions: [
        'Customizable LOI templates with guided fields.',
        'Negotiation tracker with version history and comment features.',
        'Access to a curated network of M&A legal advisors (optional integration).',
      ],
    },
    {
      id: 4,
      title: 'Definitive Agreement & Closing',
      description: 'Final legal documents are drafted, reviewed, and signed, leading to the successful transfer of ownership.',
      frictionPoints: [
        'Complex legal document management',
        'Coordination of multiple parties (lawyers, accountants)',
        'Closing checklist management',
      ],
      solutions: [
        'Centralized platform for legal document review and e-signature.',
        'Collaborative workspace for all advisors involved in the deal.',
        'Interactive closing checklist with automated notifications and task assignments.',
        'AI-Powered Contract Review (Future Integration): Analyze legal documents for key clauses, potential risks, and discrepancies.',
      ],
    },
    {
      id: 5,
      title: 'Post-Acquisition Support',
      description: 'Guidance and resources for a smooth transition post-acquisition.',
      frictionPoints: [
        'Integration challenges',
        'Lack of post-deal support',
      ],
      solutions: [
        'Resource library with best practices for integration and change management.',
        'Access to post-acquisition advisory services (optional).',
        'Community forum for sharing experiences and seeking advice.',
      ],
    },
  ];

  return (
    <div className="container">
      <h2>The Caprae Capital Acquisition Journey</h2>
      <p>Our platform is designed to streamline every step of the business acquisition process, minimizing friction and maximizing your chances of success.</p>

      <div className="acquisition-steps">
        <div className="step-navigation">
          {steps.map(step => (
            <button
              key={step.id}
              className={`step-button ${activeStep === step.id ? 'active' : ''}`}
              onClick={() => setActiveStep(step.id)}
            >
              {step.title}
            </button>
          ))}
        </div>

        <div className="step-content card">
          <h3>{steps[activeStep - 1].title}</h3>
          <p>{steps[activeStep - 1].description}</p>

          <h4>Friction Points Addressed:</h4>
          <ul>
            {steps[activeStep - 1].frictionPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>

          <h4>Our Solutions:</h4>
          <ul>
            {steps[activeStep - 1].solutions.map((solution, index) => (
              <li key={index} dangerouslySetInnerHTML={{ __html: solution }} />
            ))}
          </ul>

          <div className="step-actions">
            {activeStep > 1 && (
              <button onClick={() => setActiveStep(activeStep - 1)}>Previous Step</button>
            )}
            {activeStep < steps.length && (
              <button onClick={() => setActiveStep(activeStep + 1)}>Next Step</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcquisitionProcess;
