import React from 'react';
import ImageUploader from '../common/ImageUploader';

function BrandingFounderSection({ data, onChange }) {
  const handleField = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Branding &amp; Founder</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Upload your company logo and founder&apos;s photo with instant previews. Founder profile
        appears on Standard, Professional, and Premium templates.
      </p>

      <div className="form-grid">
        <ImageUploader
          label="Company Logo"
          value={data.logo_url}
          onChange={(url) => handleField('logo_url', url)}
          hint="Square or horizontal logo (PNG, JPG, WebP)"
        />

        <ImageUploader
          label="Founder's Photo"
          value={data.founder_photo_url}
          onChange={(url) => handleField('founder_photo_url', url)}
          hint="Clear portrait photo (PNG, JPG, WebP)"
        />

        <div className="form-group full-width">
          <label className="form-label" htmlFor="about_founder">
            About the Founder
          </label>
          <textarea
            id="about_founder"
            className="form-textarea"
            placeholder="Share the founder's background, vision, and leadership story..."
            value={data.about_founder}
            onChange={(e) => handleField('about_founder', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

export default BrandingFounderSection;
