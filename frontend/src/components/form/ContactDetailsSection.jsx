import React from 'react';

function ContactDetailsSection({ data, errors, onChange }) {
  const contact = data.contact_details || {};
  const social = contact.social_links || {};

  const updateContact = (field, value) => {
    onChange({
      ...data,
      contact_details: {
        ...contact,
        [field]: value,
      },
    });
  };

  const updateSocial = (network, value) => {
    onChange({
      ...data,
      contact_details: {
        ...contact,
        social_links: {
          ...social,
          [network]: value,
        },
      },
    });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Contact Details &amp; Social Links</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Phone and email render as clickable call/email links on your published website. Social media
        links are completely optional.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="contact_phone">
            Phone Number <span className="required">*</span>
          </label>
          <input
            id="contact_phone"
            type="tel"
            className={`form-input ${errors.phone ? 'has-error' : ''}`}
            placeholder="+91 98765 43210"
            value={contact.phone || ''}
            onChange={(e) => updateContact('phone', e.target.value)}
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="contact_email">
            Business Email <span className="required">*</span>
          </label>
          <input
            id="contact_email"
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            placeholder="contact@company.com"
            value={contact.email || ''}
            onChange={(e) => updateContact('email', e.target.value)}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group full-width">
          <label className="form-label" htmlFor="contact_address">
            Full Business Address <span className="required">*</span>
          </label>
          <textarea
            id="contact_address"
            className={`form-textarea ${errors.address ? 'has-error' : ''}`}
            style={{ minHeight: 80 }}
            placeholder="123 Health Avenue, Indiranagar, Bengaluru, Karnataka 560038"
            value={contact.address || ''}
            onChange={(e) => updateContact('address', e.target.value)}
          />
          {errors.address && <span className="form-error">{errors.address}</span>}
        </div>
      </div>

      <h3 style={{ margin: '18px 0 12px', fontSize: '1.05rem' }}>
        Social Media Links (Optional)
      </h3>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="social_website">Website</label>
          <input
            id="social_website"
            type="url"
            className="form-input"
            placeholder="https://yourcompany.com"
            value={social.website || ''}
            onChange={(e) => updateSocial('website', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="social_linkedin">LinkedIn</label>
          <input
            id="social_linkedin"
            type="url"
            className="form-input"
            placeholder="https://linkedin.com/company/..."
            value={social.linkedin || ''}
            onChange={(e) => updateSocial('linkedin', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="social_instagram">Instagram</label>
          <input
            id="social_instagram"
            type="url"
            className="form-input"
            placeholder="https://instagram.com/..."
            value={social.instagram || ''}
            onChange={(e) => updateSocial('instagram', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="social_facebook">Facebook</label>
          <input
            id="social_facebook"
            type="url"
            className="form-input"
            placeholder="https://facebook.com/..."
            value={social.facebook || ''}
            onChange={(e) => updateSocial('facebook', e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="social_twitter">X / Twitter</label>
          <input
            id="social_twitter"
            type="url"
            className="form-input"
            placeholder="https://x.com/..."
            value={social.twitter || ''}
            onChange={(e) => updateSocial('twitter', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default ContactDetailsSection;
