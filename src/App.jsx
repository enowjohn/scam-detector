import React, { useState } from 'react';
import './App.css';

const JobScamDetector = () => {
  const [jobText, setJobText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const scamIndicators = {
    highRisk: [
      { pattern: /\bwire transfer|western union|moneygram\b/gi, message: "Requests payment via wire transfer or money transfer services" },
      { pattern: /\bgift card|itunes card|google play card\b/gi, message: "Asks for payment via gift cards" },
      { pattern: /\bpay for background check|pay for training|pay for equipment\b/gi, message: "Requires you to pay for background checks, training, or equipment" },
      { pattern: /\bsend money|cash advance|upfront payment\b/gi, message: "Requests upfront payments or money transfers" },
      { pattern: /\bpersonal banking information|bank account|routing number\b/gi, message: "Asks for personal banking information" },
      { pattern: /\bsocial security number|ssn|passport copy\b/gi, message: "Requests sensitive personal documents early in process" },
      { pattern: /\btoo good to be true|amazing salary|unbelievable offer\b/gi, message: "Contains phrases indicating unrealistic offers" },
      { pattern: /\bno experience necessary|immediate hire|start today\b/gi, message: "Promises immediate employment with no qualifications" }
    ],
    mediumRisk: [
      { pattern: /\bgmail\.com|yahoo\.com|hotmail\.com|outlook\.com\b/gi, message: "Uses free email services for business communications" },
      { pattern: /\bwork from home|remote position|telecommute\b/gi, message: "Emphasizes remote work without proper company details" },
      { pattern: /\bconfidential|secret|urgent|immediate response required\b/gi, message: "Creates false urgency or secrecy" },
      { pattern: /\binterview via chat|interview via text|no interview required\b/gi, message: "Unusual interview process or no interview at all" },
      { pattern: /\bcommission only|independent contractor|1099 position\b/gi, message: "Commission-only or unclear compensation structure" },
      { pattern: /\bdata entry|envelope stuffing|product assembly\b/gi, message: "Common scam job types" }
    ],
    lowRisk: [
      { pattern: /\bclick here|apply now|limited spots\b/gi, message: "Uses aggressive call-to-action language" },
      { pattern: /\bmultiple typos|poor grammar|unprofessional language\b/gi, message: "Contains spelling or grammar errors" },
      { pattern: /\bvague job description|general responsibilities\b/gi, message: "Lacks specific job details or requirements" },
      { pattern: /\bno company name|anonymous employer|confidential company\b/gi, message: "Doesn't disclose company identity" }
    ]
  };

  const analyzeText = (text) => {
    const warnings = [];
    let riskScore = 0;
    
    const allIndicators = [
      ...scamIndicators.highRisk.map(i => ({ ...i, weight: 10 })),
      ...scamIndicators.mediumRisk.map(i => ({ ...i, weight: 5 })),
      ...scamIndicators.lowRisk.map(i => ({ ...i, weight: 2 }))
    ];

    allIndicators.forEach(indicator => {
      if (indicator.pattern.test(text)) {
        warnings.push({
          message: indicator.message,
          severity: indicator.weight >= 10 ? 'high' : indicator.weight >= 5 ? 'medium' : 'low'
        });
        riskScore += indicator.weight;
      }
    });

    const maxScore = 100;
    const normalizedScore = Math.min((riskScore / maxScore) * 100, 100);
    const safetyScore = Math.max(100 - normalizedScore, 0);

    return {
      safetyScore: Math.round(safetyScore),
      warnings,
      riskLevel: safetyScore >= 70 ? 'safe' : safetyScore >= 40 ? 'warning' : 'danger',
      totalWarnings: warnings.length,
      highRiskWarnings: warnings.filter(w => w.severity === 'high').length,
      mediumRiskWarnings: warnings.filter(w => w.severity === 'medium').length,
      lowRiskWarnings: warnings.filter(w => w.severity === 'low').length
    };
  };

  const handleAnalyze = () => {
    if (!jobText.trim()) {
      alert('Please enter a job posting or message to analyze');
      return;
    }

    setIsAnalyzing(true);
    
    setTimeout(() => {
      const result = analyzeText(jobText);
      setAnalysisResult(result);
      setIsAnalyzing(false);
    }, 1500);
  };

  const getScoreColor = (score) => {
    if (score >= 70) return 'score-safe';
    if (score >= 40) return 'score-warning';
    return 'score-danger';
  };

  const getRiskEmoji = (level) => {
    switch (level) {
      case 'safe': return '✅';
      case 'warning': return '⚠️';
      case 'danger': return '🚨';
      default: return '❓';
    }
  };

  const getRiskMessage = (level) => {
    switch (level) {
      case 'safe': return 'This appears to be legitimate';
      case 'warning': return 'Proceed with caution';
      case 'danger': return 'High scam risk - Avoid this opportunity';
      default: return 'Unable to determine risk level';
    }
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <img src="/logo/Copilot_20260423_085317.png" alt="Job Scam Detector Logo" className="logo" />
          <h1>Job Scam Detector</h1>
          <p>Protect yourself from fake job postings and recruitment scams. Analyze job descriptions and messages for suspicious patterns.</p>
        </div>
      </header>

      <main className="main-container">
        <div className="grid-layout">
          <div className="card">
            <h2 className="card-title">Analyze Job Posting</h2>
            <textarea
              className="textarea"
              placeholder="Paste the job description, email, or message here..."
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
            />
            <button 
              className="button" 
              onClick={handleAnalyze}
              disabled={isAnalyzing || !jobText.trim()}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze for Scams'}
            </button>
          </div>

          <div className="card">
            <h2 className="card-title">Quick Stats</h2>
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">400%</div>
                <div className="stat-label">Increase in Job Scams (2025)</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">$2,000+</div>
                <div className="stat-label">Average Victim Loss</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Free Protection</div>
              </div>
            </div>
            
            <div className="tips-section">
              <h3 className="tips-title">🛡️ Red Flag Warning Signs</h3>
              <ul className="tips-list">
                <li>Requests for payment or personal financial information</li>
                <li>Unprofessional email addresses (Gmail, Yahoo, etc.)</li>
                <li>Promises of high pay with little or no experience required</li>
                <li>Pressure to act immediately or offers that seem too good to be true</li>
                <li>Vague job descriptions and missing company details</li>
              </ul>
            </div>
          </div>
        </div>

        {isAnalyzing && (
          <div className="card result-card">
            <div className="loading">Analyzing job posting for scam indicators</div>
          </div>
        )}

        {analysisResult && !isAnalyzing && (
          <div className="card result-card">
            <h2 className="card-title">Analysis Results</h2>
            
            <div className={`score-display ${getScoreColor(analysisResult.safetyScore)}`}>
              {getRiskEmoji(analysisResult.riskLevel)} {analysisResult.safetyScore}/100
            </div>
            
            <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '2rem', fontWeight: '600' }}>
              {getRiskMessage(analysisResult.riskLevel)}
            </p>

            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{analysisResult.totalWarnings}</div>
                <div className="stat-label">Total Warnings</div>
              </div>
              <div className="stat-item">
                <div className="stat-number" style={{ color: '#dc3545' }}>
                  {analysisResult.highRiskWarnings}
                </div>
                <div className="stat-label">High Risk</div>
              </div>
              <div className="stat-item">
                <div className="stat-number" style={{ color: '#ffc107' }}>
                  {analysisResult.mediumRiskWarnings}
                </div>
                <div className="stat-label">Medium Risk</div>
              </div>
              <div className="stat-item">
                <div className="stat-number" style={{ color: '#17a2b8' }}>
                  {analysisResult.lowRiskWarnings}
                </div>
                <div className="stat-label">Low Risk</div>
              </div>
            </div>

            {analysisResult.warnings.length > 0 && (
              <div style={{ marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#2c3e50' }}>Detected Warning Signs:</h3>
                <ul className="warning-list">
                  {analysisResult.warnings.map((warning, index) => (
                    <li key={index} className="warning-item">
                      <span className="warning-icon">
                        {warning.severity === 'high' ? '🚨' : warning.severity === 'medium' ? '⚠️' : 'ℹ️'}
                      </span>
                      <span className="warning-text">{warning.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {analysisResult.warnings.length === 0 && (
              <div style={{ textAlign: 'center', padding: '2rem', background: '#d4edda', borderRadius: '8px', marginTop: '1rem' }}>
                <p style={{ color: '#155724', fontWeight: '600' }}>✅ No obvious scam indicators detected</p>
                <p style={{ color: '#155724', marginTop: '0.5rem' }}>Still, always research the company and never share personal information prematurely.</p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <p>© 2025 Job Scam Detector | Protecting Job Seekers Worldwide | Stay Safe, Stay Informed</p>
        </div>
      </footer>
    </div>
  );
};

export default JobScamDetector;
