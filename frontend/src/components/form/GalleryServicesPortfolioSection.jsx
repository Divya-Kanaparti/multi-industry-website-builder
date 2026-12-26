import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import ImageUploader from '../common/ImageUploader';

function GalleryServicesPortfolioSection({ data, errors, onChange }) {
  // Services handlers
  const addService = () => {
    onChange({
      ...data,
      services: [...data.services, { title: '', description: '' }],
    });
  };

  const updateService = (idx, field, value) => {
    const updated = data.services.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    onChange({ ...data, services: updated });
  };

  const removeService = (idx) => {
    onChange({
      ...data,
      services: data.services.filter((_, i) => i !== idx),
    });
  };

  // Portfolio handlers
  const addPortfolio = () => {
    onChange({
      ...data,
      portfolio: [
        ...data.portfolio,
        { title: '', description: '', image_url: '', project_link: '' },
      ],
    });
  };

  const updatePortfolio = (idx, field, value) => {
    const updated = data.portfolio.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    onChange({ ...data, portfolio: updated });
  };

  const removePortfolio = (idx) => {
    onChange({
      ...data,
      portfolio: data.portfolio.filter((_, i) => i !== idx),
    });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Services, Portfolio &amp; Gallery</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Add your core services, optional portfolio projects, and gallery photos.
      </p>

      {/* Services Offered */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Services Offered</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addService}>
            <Plus size={15} /> Add Service
          </button>
        </div>
        {errors.services && (
          <div className="form-error" style={{ marginBottom: 10 }}>
            {errors.services}
          </div>
        )}

        {data.services.length === 0 ? (
          <p className="form-hint">No services added yet. Click &ldquo;Add Service&rdquo; to begin.</p>
        ) : (
          data.services.map((service, idx) => (
            <div key={idx} className="repeater-item">
              <div className="repeater-item-header">
                <strong style={{ fontSize: '0.9rem' }}>Service #{idx + 1}</strong>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => removeService(idx)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <div className="form-grid">
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Service Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., 24/7 Emergency & Trauma Care"
                    value={service.title}
                    onChange={(e) => updateService(idx, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Short Description *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Brief description of what this service covers"
                    value={service.description}
                    onChange={(e) => updateService(idx, 'description', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Portfolio / Projects */}
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Portfolio / Projects (Optional)</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addPortfolio}>
            <Plus size={15} /> Add Project
          </button>
        </div>

        {data.portfolio.length === 0 ? (
          <p className="form-hint">
            Shown on Professional &amp; Premium tiers. Click &ldquo;Add Project&rdquo; if applicable.
          </p>
        ) : (
          data.portfolio.map((item, idx) => (
            <div key={idx} className="repeater-item">
              <div className="repeater-item-header">
                <strong style={{ fontSize: '0.9rem' }}>Project #{idx + 1}</strong>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => removePortfolio(idx)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Project Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Cardiac Care Wing Expansion"
                    value={item.title}
                    onChange={(e) => updatePortfolio(idx, 'title', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Project Link (Optional)</label>
                  <input
                    type="url"
                    className="form-input"
                    placeholder="https://..."
                    value={item.project_link || ''}
                    onChange={(e) => updatePortfolio(idx, 'project_link', e.target.value)}
                  />
                </div>
                <div className="form-group full-width">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: 74 }}
                    placeholder="Highlights and outcomes of this project..."
                    value={item.description || ''}
                    onChange={(e) => updatePortfolio(idx, 'description', e.target.value)}
                  />
                </div>
                <div className="form-group full-width" style={{ marginBottom: 0 }}>
                  <ImageUploader
                    label="Project Image (Optional)"
                    value={item.image_url || ''}
                    onChange={(url) => updatePortfolio(idx, 'image_url', url)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Image Gallery */}
      <div>
        <h3 style={{ margin: '0 0 10px', fontSize: '1.05rem' }}>Image Gallery (Optional)</h3>
        <ImageUploader
          multiple
          value={data.gallery_urls}
          onChange={(urls) => onChange({ ...data, gallery_urls: urls })}
          hint="Upload 1 or more photos (PNG, JPG, WebP). Shown on Professional & Premium tiers."
        />
      </div>
    </div>
  );
}

export default GalleryServicesPortfolioSection;
