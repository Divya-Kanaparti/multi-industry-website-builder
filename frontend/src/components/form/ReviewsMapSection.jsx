import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import GoogleMapEmbed from '../common/GoogleMapEmbed';

function ReviewsMapSection({ data, onChange }) {
  const addReview = () => {
    onChange({
      ...data,
      reviews: [
        ...data.reviews,
        { client_name: '', role_or_company: '', rating: 5, comment: '' },
      ],
    });
  };

  const updateReview = (idx, field, value) => {
    const updated = data.reviews.map((item, i) =>
      i === idx ? { ...item, [field]: value } : item
    );
    onChange({ ...data, reviews: updated });
  };

  const removeReview = (idx) => {
    onChange({
      ...data,
      reviews: data.reviews.filter((_, i) => i !== idx),
    });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Client Reviews &amp; Google Map</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Add client testimonials and your Google Maps link or street address for a live free map
        preview.
      </p>

      {/* Google Map Link */}
      <div className="form-group" style={{ marginBottom: 24 }}>
        <label className="form-label" htmlFor="google_map_link">
          Google Map Link or Full Address
        </label>
        <input
          id="google_map_link"
          type="text"
          className="form-input"
          placeholder="Paste a Google Maps share/embed link or enter street address (e.g., MG Road, Bengaluru)"
          value={data.google_map_link}
          onChange={(e) => onChange({ ...data, google_map_link: e.target.value })}
        />
        <span className="form-hint">
          Uses a free standard Google Maps iframe embed—no paid API keys required.
        </span>
        <div style={{ marginTop: 12 }}>
          <GoogleMapEmbed mapLinkOrAddress={data.google_map_link} />
        </div>
      </div>

      {/* Client Reviews */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Client Testimonials (Optional)</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={addReview}>
            <Plus size={15} /> Add Review
          </button>
        </div>

        {data.reviews.length === 0 ? (
          <p className="form-hint">
            Shown on Professional &amp; Premium templates. Click &ldquo;Add Review&rdquo; to include
            client testimonials.
          </p>
        ) : (
          data.reviews.map((rev, idx) => (
            <div key={idx} className="repeater-item">
              <div className="repeater-item-header">
                <strong style={{ fontSize: '0.9rem' }}>Review #{idx + 1}</strong>
                <button
                  type="button"
                  className="btn btn-danger-ghost btn-sm"
                  onClick={() => removeReview(idx)}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Client Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Rajesh Kumar"
                    value={rev.client_name}
                    onChange={(e) => updateReview(idx, 'client_name', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Role / Company (Optional)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Patient / CEO at TechCorp"
                    value={rev.role_or_company || ''}
                    onChange={(e) => updateReview(idx, 'role_or_company', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Rating</label>
                  <select
                    className="form-select"
                    value={rev.rating}
                    onChange={(e) => updateReview(idx, 'rating', Number(e.target.value))}
                  >
                    <option value={5}>5 Stars — Excellent</option>
                    <option value={4}>4 Stars — Very Good</option>
                    <option value={3}>3 Stars — Good</option>
                    <option value={2}>2 Stars — Fair</option>
                    <option value={1}>1 Star — Poor</option>
                  </select>
                </div>
                <div className="form-group full-width" style={{ marginBottom: 0 }}>
                  <label className="form-label">Review Comment *</label>
                  <textarea
                    className="form-textarea"
                    style={{ minHeight: 74 }}
                    placeholder="What did the client say about your business?"
                    value={rev.comment}
                    onChange={(e) => updateReview(idx, 'comment', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReviewsMapSection;
