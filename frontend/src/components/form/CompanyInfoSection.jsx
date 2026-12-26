import React from 'react';

const INDUSTRY_OPTIONS = [
  { value: 'hospital', label: 'Hospital / Healthcare' },
  { value: 'it_software', label: 'IT & Software' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'restaurant', label: 'Restaurant' },
];

function CompanyInfoSection({ data, errors, onChange }) {
  const handleField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Company Information</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Your industry selection dynamically styles all 4 website templates with matching colors,
        icons, and typography.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="company_name">
            Company Name <span className="required">*</span>
          </label>
          <input
            id="company_name"
            type="text"
            className={`form-input ${errors.company_name ? 'has-error' : ''}`}
            placeholder="e.g., Apex Multi-Specialty Hospital"
            value={data.company_name}
            onChange={(e) => handleField('company_name', e.target.value)}
          />
          {errors.company_name && <span className="form-error">{errors.company_name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="industry">
            Industry <span className="required">*</span>
          </label>
          <select
            id="industry"
            className={`form-select ${errors.industry ? 'has-error' : ''}`}
            value={data.industry}
            onChange={(e) => handleField('industry', e.target.value)}
          >
            <option value="">Select your industry...</option>
            {INDUSTRY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          {errors.industry && <span className="form-error">{errors.industry}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="tagline">
            Tagline <span className="required">*</span>
          </label>
          <input
            id="tagline"
            type="text"
            className={`form-input ${errors.tagline ? 'has-error' : ''}`}
            placeholder="e.g., Compassionate Care, Advanced Medicine"
            value={data.tagline}
            onChange={(e) => handleField('tagline', e.target.value)}
          />
          {errors.tagline && <span className="form-error">{errors.tagline}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="about_company">
            About the Company <span className="required">*</span>
          </label>
          <textarea
            id="about_company"
            className={`form-textarea ${errors.about_company ? 'has-error' : ''}`}
            placeholder="Describe your company's mission, expertise, and what sets you apart..."
            value={data.about_company}
            onChange={(e) => handleField('about_company', e.target.value)}
          />
          {errors.about_company && <span className="form-error">{errors.about_company}</span>}
        </div>
      </div>
    </div>
  );
}

export default CompanyInfoSection;
