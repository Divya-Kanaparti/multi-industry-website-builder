import React from 'react';
import { Award, Users } from 'lucide-react';

function BusinessStatsSection({ data, errors, onChange }) {
  const handleNumber = (field, rawValue) => {
    if (rawValue === '') {
      onChange({ ...data, [field]: '' });
      return;
    }
    const parsed = Number(rawValue);
    onChange({ ...data, [field]: Number.isNaN(parsed) ? rawValue : parsed });
  };

  return (
    <div>
      <h2 style={{ margin: '0 0 6px' }}>Business Statistics</h2>
      <p style={{ margin: '0 0 22px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
        Enter non-negative whole numbers. These appear as highlight stat cards on Standard,
        Professional, and Premium templates.
      </p>

      <div className="form-grid">
        <div className="form-group">
          <label className="form-label" htmlFor="total_projects">
            Total Projects Completed <span className="required">*</span>
          </label>
          <input
            id="total_projects"
            type="number"
            min="0"
            step="1"
            className={`form-input ${errors.total_projects ? 'has-error' : ''}`}
            placeholder="e.g., 250"
            value={data.total_projects}
            onChange={(e) => handleNumber('total_projects', e.target.value)}
          />
          {errors.total_projects && <span className="form-error">{errors.total_projects}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="total_clients">
            Total Clients / Patients Served <span className="required">*</span>
          </label>
          <input
            id="total_clients"
            type="number"
            min="0"
            step="1"
            className={`form-input ${errors.total_clients ? 'has-error' : ''}`}
            placeholder="e.g., 12000"
            value={data.total_clients}
            onChange={(e) => handleNumber('total_clients', e.target.value)}
          />
          {errors.total_clients && <span className="form-error">{errors.total_clients}</span>}
        </div>
      </div>

      {/* Live Preview Stat Cards */}
      <div style={{ marginTop: 12 }}>
        <p className="form-hint" style={{ marginBottom: 10 }}>
          Live Highlight Stat Card Preview:
        </p>
        <div className="site-stats-row">
          <div className="site-stat-card" style={{ borderLeftColor: 'var(--primary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
              <Award size={18} color="var(--primary)" /> Total Projects Completed
            </div>
            <div className="site-stat-value" style={{ color: 'var(--primary)', marginTop: 6 }}>
              {data.total_projects !== '' && Number(data.total_projects) >= 0
                ? `${Number(data.total_projects).toLocaleString()}+`
                : '0+'}
            </div>
          </div>

          <div className="site-stat-card" style={{ borderLeftColor: 'var(--success)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
              <Users size={18} color="var(--success)" /> Total Clients Served
            </div>
            <div className="site-stat-value" style={{ color: 'var(--success)', marginTop: 6 }}>
              {data.total_clients !== '' && Number(data.total_clients) >= 0
                ? `${Number(data.total_clients).toLocaleString()}+`
                : '0+'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessStatsSection;
