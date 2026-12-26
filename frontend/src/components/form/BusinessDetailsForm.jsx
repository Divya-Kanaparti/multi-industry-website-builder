import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Save,
  AlertCircle,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { websiteService } from '../../services/websiteService';
import CompanyInfoSection from './CompanyInfoSection';
import BrandingFounderSection from './BrandingFounderSection';
import GalleryServicesPortfolioSection from './GalleryServicesPortfolioSection';
import BusinessStatsSection from './BusinessStatsSection';
import ReviewsMapSection from './ReviewsMapSection';
import ContactDetailsSection from './ContactDetailsSection';

const TABS = [
  { id: 0, label: 'Company Info' },
  { id: 1, label: 'Branding & Founder' },
  { id: 2, label: 'Services & Media' },
  { id: 3, label: 'Business Stats' },
  { id: 4, label: 'Reviews & Map' },
  { id: 5, label: 'Contact Details' },
];

const INITIAL_FORM = {
  company_name: '',
  tagline: '',
  industry: '',
  about_company: '',
  logo_url: '',
  founder_photo_url: '',
  about_founder: '',
  services: [{ title: '', description: '' }],
  portfolio: [],
  gallery_urls: [],
  total_projects: 0,
  total_clients: 0,
  google_map_link: '',
  reviews: [],
  contact_details: {
    phone: '',
    email: '',
    address: '',
    social_links: {
      website: '',
      linkedin: '',
      instagram: '',
      facebook: '',
      twitter: '',
    },
  },
};

function BusinessDetailsForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editId = searchParams.get('id');

  const [activeTab, setActiveTab] = useState(0);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(Boolean(editId));
  const [saving, setSaving] = useState(false);
  const [apiError, setApiError] = useState('');
  const [existingSite, setExistingSite] = useState(null);
  const [savedLiveSlug, setSavedLiveSlug] = useState('');

  useEffect(() => {
    if (!editId) return;
    let active = true;
    const loadExisting = async () => {
      try {
        const list = await websiteService.getMyWebsites();
        const found = (Array.isArray(list) ? list : []).find(
          (item) => String(item.id) === String(editId)
        );
        if (active && found) {
          setExistingSite(found);
          setFormData({
            company_name: found.company_name || '',
            tagline: found.tagline || '',
            industry: found.industry || '',
            about_company: found.about_company || '',
            logo_url: found.logo_url || '',
            founder_photo_url: found.founder_photo_url || '',
            about_founder: found.about_founder || '',
            services:
              Array.isArray(found.services) && found.services.length > 0
                ? found.services
                : [{ title: '', description: '' }],
            portfolio: Array.isArray(found.portfolio) ? found.portfolio : [],
            gallery_urls: Array.isArray(found.gallery_urls) ? found.gallery_urls : [],
            total_projects: found.total_projects ?? 0,
            total_clients: found.total_clients ?? 0,
            google_map_link: found.google_map_link || '',
            reviews: Array.isArray(found.reviews) ? found.reviews : [],
            contact_details: {
              phone: found.contact_details?.phone || '',
              email: found.contact_details?.email || '',
              address: found.contact_details?.address || '',
              social_links: {
                website: found.contact_details?.social_links?.website || '',
                linkedin: found.contact_details?.social_links?.linkedin || '',
                instagram: found.contact_details?.social_links?.instagram || '',
                facebook: found.contact_details?.social_links?.facebook || '',
                twitter: found.contact_details?.social_links?.twitter || '',
              },
            },
          });
        } else if (active) {
          setApiError('Business profile not found.');
        }
      } catch (err) {
        if (active) {
          setApiError(err.response?.data?.detail || 'Failed to load business profile.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadExisting();
    return () => {
      active = false;
    };
  }, [editId]);

  const validateAll = () => {
    const next = {};

    if (!formData.company_name.trim()) next.company_name = 'Company name is required.';
    if (!formData.industry) next.industry = 'Please select an industry.';
    if (!formData.tagline.trim()) next.tagline = 'Tagline is required.';
    if (!formData.about_company.trim()) next.about_company = 'About the company is required.';

    const validServices = formData.services.filter(
      (s) => s.title.trim() && s.description.trim()
    );
    if (validServices.length === 0) {
      next.services = 'Add at least one service with both title and description.';
    }

    const projectsNum = Number(formData.total_projects);
    if (
      formData.total_projects === '' ||
      Number.isNaN(projectsNum) ||
      !Number.isInteger(projectsNum) ||
      projectsNum < 0
    ) {
      next.total_projects = 'Enter a valid non-negative whole number.';
    }

    const clientsNum = Number(formData.total_clients);
    if (
      formData.total_clients === '' ||
      Number.isNaN(clientsNum) ||
      !Number.isInteger(clientsNum) ||
      clientsNum < 0
    ) {
      next.total_clients = 'Enter a valid non-negative whole number.';
    }

    const phone = formData.contact_details?.phone?.trim() || '';
    if (!phone) {
      next.phone = 'Phone number is required.';
    } else if (!/^[+\d][\d\s\-()]{6,18}$/.test(phone)) {
      next.phone = 'Enter a valid phone number.';
    }

    const email = formData.contact_details?.email?.trim() || '';
    if (!email) {
      next.email = 'Business email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid email address.';
    }

    if (!formData.contact_details?.address?.trim()) {
      next.address = 'Business address is required.';
    }

    setErrors(next);
    return next;
  };

  const tabHasError = (tabIdx) => {
    if (tabIdx === 0) {
      return Boolean(
        errors.company_name || errors.industry || errors.tagline || errors.about_company
      );
    }
    if (tabIdx === 2) return Boolean(errors.services);
    if (tabIdx === 3) return Boolean(errors.total_projects || errors.total_clients);
    if (tabIdx === 5) return Boolean(errors.phone || errors.email || errors.address);
    return false;
  };

  const buildCleanPayload = () => {
    const cleanSocial = {};
    const rawSocial = formData.contact_details.social_links || {};
    Object.entries(rawSocial).forEach(([k, v]) => {
      if (v && v.trim()) cleanSocial[k] = v.trim();
    });

    return {
      company_name: formData.company_name.trim(),
      tagline: formData.tagline.trim(),
      industry: formData.industry,
      about_company: formData.about_company.trim(),
      logo_url: formData.logo_url || null,
      founder_photo_url: formData.founder_photo_url || null,
      about_founder: formData.about_founder?.trim() || '',
      total_projects: Number(formData.total_projects) || 0,
      total_clients: Number(formData.total_clients) || 0,
      google_map_link: formData.google_map_link?.trim() || null,
      services: formData.services
        .filter((s) => s.title.trim() && s.description.trim())
        .map((s) => ({ title: s.title.trim(), description: s.description.trim() })),
      portfolio: formData.portfolio
        .filter((p) => p.title.trim())
        .map((p) => ({
          title: p.title.trim(),
          description: p.description?.trim() || '',
          image_url: p.image_url || null,
          project_link: p.project_link?.trim() || null,
        })),
      gallery_urls: (formData.gallery_urls || []).filter(Boolean),
      reviews: formData.reviews
        .filter((r) => r.client_name.trim() && r.comment.trim())
        .map((r) => ({
          client_name: r.client_name.trim(),
          role_or_company: r.role_or_company?.trim() || '',
          rating: Number(r.rating) || 5,
          comment: r.comment.trim(),
        })),
      contact_details: {
        phone: formData.contact_details.phone.trim(),
        email: formData.contact_details.email.trim(),
        address: formData.contact_details.address.trim(),
        social_links: cleanSocial,
      },
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    setSavedLiveSlug('');

    const validationErrors = validateAll();
    if (Object.keys(validationErrors).length > 0) {
      if (
        validationErrors.company_name ||
        validationErrors.industry ||
        validationErrors.tagline ||
        validationErrors.about_company
      ) {
        setActiveTab(0);
      } else if (validationErrors.services) {
        setActiveTab(2);
      } else if (validationErrors.total_projects || validationErrors.total_clients) {
        setActiveTab(3);
      } else if (
        validationErrors.phone ||
        validationErrors.email ||
        validationErrors.address
      ) {
        setActiveTab(5);
      }
      setApiError('Please fix the highlighted validation errors before saving.');
      return;
    }

    setSaving(true);
    try {
      const payload = buildCleanPayload();
      let saved;
      if (editId && existingSite) {
        saved = await websiteService.updateWebsite(existingSite.id, payload);
      } else {
        saved = await websiteService.createWebsite(payload);
      }

      if (saved?.is_published && saved?.slug) {
        setSavedLiveSlug(saved.slug);
      } else {
        navigate(`/templates?id=${saved.id}`);
      }
    } catch (err) {
      setApiError(
        err.response?.data?.detail || 'Could not save business details. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="center-screen">
        <div className="spinner" />
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>Loading business profile...</p>
      </div>
    );
  }

  return (
    <div className="builder-page">
      <div className="container-narrow">
        <div className="page-header">
          <div>
            <h1>
              {existingSite?.is_published
                ? 'Edit Published Website'
                : editId
                ? 'Edit Business Details'
                : 'Create Your Business Website'}
            </h1>
            <p>
              {existingSite?.is_published
                ? 'Changes saved here will immediately update your live public URL.'
                : 'Complete all 6 sections to preview 4 industry-themed templates.'}
            </p>
          </div>
          <Link to="/dashboard" className="btn btn-secondary btn-sm">
            Back to Dashboard
          </Link>
        </div>

        {savedLiveSlug && (
          <div className="alert alert-success" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={18} />
              Your live website has been updated!
            </span>
            <a
              href={`/site/${savedLiveSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success btn-sm"
            >
              <ExternalLink size={14} /> View Updated Live Site
            </a>
          </div>
        )}

        {apiError && (
          <div className="alert alert-error">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{apiError}</span>
          </div>
        )}

        {/* 6-Tab Wizard Header */}
        <div className="wizard-tabs">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`wizard-tab ${activeTab === tab.id ? 'active' : ''} ${
                tabHasError(tab.id) ? 'has-error' : ''
              }`}
            >
              <span className="wizard-tab-num">Step 0{tab.id + 1}</span>
              <span className="wizard-tab-title">{tab.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="card">
          <div className="card-body">
            {activeTab === 0 && (
              <CompanyInfoSection data={formData} errors={errors} onChange={setFormData} />
            )}
            {activeTab === 1 && (
              <BrandingFounderSection data={formData} onChange={setFormData} />
            )}
            {activeTab === 2 && (
              <GalleryServicesPortfolioSection
                data={formData}
                errors={errors}
                onChange={setFormData}
              />
            )}
            {activeTab === 3 && (
              <BusinessStatsSection data={formData} errors={errors} onChange={setFormData} />
            )}
            {activeTab === 4 && <ReviewsMapSection data={formData} onChange={setFormData} />}
            {activeTab === 5 && (
              <ContactDetailsSection data={formData} errors={errors} onChange={setFormData} />
            )}

            <div className="wizard-actions">
              <button
                type="button"
                className="btn btn-secondary"
                disabled={activeTab === 0}
                onClick={() => setActiveTab((prev) => Math.max(0, prev - 1))}
              >
                <ChevronLeft size={16} /> Previous
              </button>

              <div style={{ display: 'flex', gap: 10 }}>
                {activeTab < TABS.length - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setActiveTab((prev) => Math.min(TABS.length - 1, prev + 1))}
                  >
                    Next Section <ChevronRight size={16} />
                  </button>
                ) : null}

                <button type="submit" className="btn btn-success" disabled={saving}>
                  <Save size={16} />{' '}
                  {saving
                    ? 'Saving...'
                    : existingSite?.is_published
                    ? 'Save & Update Live Site'
                    : 'Save & Preview Templates'}
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BusinessDetailsForm;
