// import { useState, useEffect, useRef } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import {
//   Building2,
//   Image as ImageIcon,
//   Briefcase,
//   BarChart3,
//   MapPin,
//   Plus,
//   Trash2,
//   Save,
//   ArrowLeft,
//   AlertCircle,
//   Upload,
// } from 'lucide-react';
// import { websiteApi, uploadApi } from '../api/endpoints';
// import { INDUSTRIES } from '../data/industries';
// import ImageUploadField from '../components/ImageUploadField';
// import GoogleMapPreview from '../components/GoogleMapPreview';
// import { useToast } from '../components/Toast';

// const TABS = [
//   { id: 'company', label: 'Company Info', icon: Building2 },
//   { id: 'branding', label: 'Branding & Founder', icon: ImageIcon },
//   { id: 'offerings', label: 'Services, Portfolio & Gallery', icon: Briefcase },
//   { id: 'stats', label: 'Stats & Testimonials', icon: BarChart3 },
//   { id: 'contact', label: 'Map & Contact Details', icon: MapPin },
// ];

// const INITIAL_FORM = {
//   companyName: '',
//   tagline: '',
//   industry: 'hospital',
//   aboutCompany: '',
//   logoUrl: '',
//   founderPhotoUrl: '',
//   aboutFounder: '',
//   services: [{ title: '', description: '' }],
//   portfolio: [{ title: '', category: '', description: '', imageUrl: '' }],
//   galleryUrls: [],
//   totalProjects: 0,
//   totalClients: 0,
//   testimonials: [{ name: '', role: '', rating: 5, quote: '' }],
//   googleMapLink: '',
//   contactDetails: {
//     phone: '',
//     email: '',
//     address: '',
//     socialLinks: {
//       website: '',
//       linkedin: '',
//       instagram: '',
//       twitter: '',
//       facebook: '',
//     },
//   },
// };

// export default function WebsiteFormPage() {
//   const { id } = useParams();
//   const isEdit = Boolean(id);
//   const navigate = useNavigate();
//   const { showToast } = useToast();
//   const galleryInputRef = useRef(null);

//   const [activeTab, setActiveTab] = useState('company');
//   const [form, setForm] = useState(INITIAL_FORM);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(isEdit);
//   const [saving, setSaving] = useState(false);
//   const [uploadingGallery, setUploadingGallery] = useState(false);
//   const [apiError, setApiError] = useState('');

//   useEffect(() => {
//     if (!isEdit) return;
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setApiError('');
//       try {
//         const site = await websiteApi.getById(id);
//         if (cancelled) return;
//         setForm({
//           ...INITIAL_FORM,
//           ...site,
//           services: site.services?.length ? site.services : [{ title: '', description: '' }],
//           portfolio: site.portfolio?.length
//             ? site.portfolio
//             : [{ title: '', category: '', description: '', imageUrl: '' }],
//           galleryUrls: site.galleryUrls || [],
//           testimonials: site.testimonials?.length
//             ? site.testimonials
//             : [{ name: '', role: '', rating: 5, quote: '' }],
//           contactDetails: {
//             ...INITIAL_FORM.contactDetails,
//             ...(site.contactDetails || {}),
//             socialLinks: {
//               ...INITIAL_FORM.contactDetails.socialLinks,
//               ...(site.contactDetails?.socialLinks || {}),
//             },
//           },
//         });
//       } catch (err) {
//         if (!cancelled) setApiError(err.message || 'Failed to load website details.');
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [id, isEdit]);

//   const updateField = (field, value) => {
//     setForm((prev) => ({ ...prev, [field]: value }));
//   };

//   const updateContact = (field, value) => {
//     setForm((prev) => ({
//       ...prev,
//       contactDetails: { ...prev.contactDetails, [field]: value },
//     }));
//   };

//   const updateSocial = (field, value) => {
//     setForm((prev) => ({
//       ...prev,
//       contactDetails: {
//         ...prev.contactDetails,
//         socialLinks: { ...prev.contactDetails.socialLinks, [field]: value },
//       },
//     }));
//   };

//   // Dynamic list helpers
//   const updateListItem = (key, index, field, value) => {
//     setForm((prev) => {
//       const nextList = [...prev[key]];
//       nextList[index] = { ...nextList[index], [field]: value };
//       return { ...prev, [key]: nextList };
//     });
//   };

//   const addListItem = (key, template) => {
//     setForm((prev) => ({ ...prev, [key]: [...prev[key], template] }));
//   };

//   const removeListItem = (key, index) => {
//     setForm((prev) => ({
//       ...prev,
//       [key]: prev[key].filter((_, idx) => idx !== index),
//     }));
//   };

//   const handleGalleryUpload = async (e) => {
//     const files = Array.from(e.target.files || []);
//     if (!files.length) return;
//     setUploadingGallery(true);
//     try {
//       const uploaded = [];
//       for (const file of files) {
//         if (!['image/png', 'image/jpeg', 'image/jpg', 'image/webp'].includes(file.type)) {
//           showToast(`Skipped ${file.name}: only PNG, JPG, WebP allowed.`, 'error');
//           continue;
//         }
//         if (file.size > 5 * 1024 * 1024) {
//           showToast(`Skipped ${file.name}: exceeds 5 MB limit.`, 'error');
//           continue;
//         }
//         const res = await uploadApi.uploadImage(file);
//         uploaded.push(res.url);
//       }
//       if (uploaded.length) {
//         setForm((prev) => ({
//           ...prev,
//           galleryUrls: [...prev.galleryUrls, ...uploaded],
//         }));
//       }
//     } catch (err) {
//       showToast(err.message || 'Gallery upload failed.', 'error');
//     } finally {
//       setUploadingGallery(false);
//       e.target.value = '';
//     }
//   };

//   const removeGalleryImage = (index) => {
//     setForm((prev) => ({
//       ...prev,
//       galleryUrls: prev.galleryUrls.filter((_, i) => i !== index),
//     }));
//   };

//   const validate = () => {
//     const next = {};
//     let firstInvalidTab = null;
//     const mark = (key, msg, tab) => {
//       next[key] = msg;
//       if (!firstInvalidTab) firstInvalidTab = tab;
//     };

//     if (!form.companyName.trim()) mark('companyName', 'Company name is required.', 'company');
//     if (!form.tagline.trim()) mark('tagline', 'Tagline is required.', 'company');
//     if (!form.industry) mark('industry', 'Please select an industry.', 'company');
//     if (!form.aboutCompany.trim() || form.aboutCompany.trim().length < 20) {
//       mark('aboutCompany', 'Please provide at least 20 characters about the company.', 'company');
//     }

//     const validServices = form.services.filter((s) => s.title.trim());
//     if (validServices.length === 0) {
//       mark('services', 'Add at least one service with a title.', 'offerings');
//     }

//     const projNum = Number(form.totalProjects);
//     const clientNum = Number(form.totalClients);
//     if (!Number.isInteger(projNum) || projNum < 0) {
//       mark('totalProjects', 'Total projects must be a non-negative integer.', 'stats');
//     }
//     if (!Number.isInteger(clientNum) || clientNum < 0) {
//       mark('totalClients', 'Total clients must be a non-negative integer.', 'stats');
//     }

//     const phone = form.contactDetails.phone.trim();
//     const email = form.contactDetails.email.trim();
//     if (!phone || !/^[+\d\s()-]{7,20}$/.test(phone)) {
//       mark('phone', 'Enter a valid phone number (7-20 digits).', 'contact');
//     }
//     if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       mark('email', 'Enter a valid business email address.', 'contact');
//     }
//     if (!form.contactDetails.address.trim()) {
//       mark('address', 'Full business address is required.', 'contact');
//     }

//     setErrors(next);
//     if (firstInvalidTab) {
//       setActiveTab(firstInvalidTab);
//       return false;
//     }
//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setApiError('');
//     if (!validate()) {
//       showToast('Please fix the highlighted fields before saving.', 'error');
//       return;
//     }

//     const cleanedPayload = {
//       ...form,
//       companyName: form.companyName.trim(),
//       tagline: form.tagline.trim(),
//       aboutCompany: form.aboutCompany.trim(),
//       aboutFounder: form.aboutFounder.trim(),
//       totalProjects: Number(form.totalProjects) || 0,
//       totalClients: Number(form.totalClients) || 0,
//       services: form.services.filter((s) => s.title.trim()),
//       portfolio: form.portfolio.filter((p) => p.title.trim()),
//       testimonials: form.testimonials.filter((t) => t.name.trim() && t.quote.trim()),
//       googleMapLink: form.googleMapLink.trim() || form.contactDetails.address.trim(),
//     };

//     setSaving(true);
//     try {
//       if (isEdit) {
//         await websiteApi.update(id, cleanedPayload);
//         showToast('Website details updated successfully!', 'success');
//         navigate('/dashboard');
//       } else {
//         const created = await websiteApi.create(cleanedPayload);
//         showToast('Business details saved! Choose your industry template.', 'success');
//         navigate(`/websites/${created.id}/templates`);
//       }
//     } catch (err) {
//       setApiError(err.message || 'Failed to save website details.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="page-shell">
//         <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
//           <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
//           <p style={{ color: 'var(--text-muted)' }}>Loading business details...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="page-shell">
//       <div className="container" style={{ maxWidth: 960 }}>
//         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
//           <div>
//             <Link
//               to="/dashboard"
//               style={{
//                 display: 'inline-flex',
//                 alignItems: 'center',
//                 gap: 6,
//                 fontSize: '0.875rem',
//                 color: 'var(--text-muted)',
//                 marginBottom: 6,
//               }}
//             >
//               <ArrowLeft size={15} /> Back to Dashboard
//             </Link>
//             <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', margin: 0 }}>
//               {isEdit ? 'Edit Website Details' : 'Create Business Website'}
//             </h1>
//           </div>
//           {isEdit && form.isPublished && form.slug && (
//             <Link to={`/site/${form.slug}`} target="_blank" className="btn btn-secondary btn-sm">
//               View Live Site
//             </Link>
//           )}
//         </div>

//         {apiError && (
//           <div className="alert alert-danger" style={{ marginBottom: 18 }}>
//             <AlertCircle size={18} />
//             <span>{apiError}</span>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="card">
//           <div className="card-body">
//             {/* Section Tabs */}
//             <div className="tabs-bar" role="tablist">
//               {TABS.map((tab) => {
//                 const Icon = tab.icon;
//                 return (
//                   <button
//                     key={tab.id}
//                     type="button"
//                     role="tab"
//                     aria-selected={activeTab === tab.id}
//                     className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
//                     onClick={() => setActiveTab(tab.id)}
//                   >
//                     <Icon size={16} />
//                     {tab.label}
//                   </button>
//                 );
//               })}
//             </div>

//             {/* TAB 1: Company Info */}
//             {activeTab === 'company' && (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
//                 <div className="grid-2">
//                   <div className="form-group">
//                     <label className="form-label">
//                       Company Name <span className="req">*</span>
//                     </label>
//                     <input
//                       type="text"
//                       className={`form-input ${errors.companyName ? 'has-error' : ''}`}
//                       placeholder="e.g., Apex Multispeciality Hospital"
//                       value={form.companyName}
//                       onChange={(e) => updateField('companyName', e.target.value)}
//                     />
//                     {errors.companyName && <span className="form-error">{errors.companyName}</span>}
//                   </div>

//                   <div className="form-group">
//                     <label className="form-label">
//                       Industry <span className="req">*</span>
//                     </label>
//                     <select
//                       className={`form-select ${errors.industry ? 'has-error' : ''}`}
//                       value={form.industry}
//                       onChange={(e) => updateField('industry', e.target.value)}
//                     >
//                       {INDUSTRIES.map((ind) => (
//                         <option key={ind.key} value={ind.key}>
//                           {ind.label}
//                         </option>
//                       ))}
//                     </select>
//                     {errors.industry && <span className="form-error">{errors.industry}</span>}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label">
//                     Tagline <span className="req">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     className={`form-input ${errors.tagline ? 'has-error' : ''}`}
//                     placeholder="e.g., Compassionate Care, Advanced Medicine"
//                     value={form.tagline}
//                     onChange={(e) => updateField('tagline', e.target.value)}
//                   />
//                   {errors.tagline && <span className="form-error">{errors.tagline}</span>}
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label">
//                     About the Company <span className="req">*</span>
//                   </label>
//                   <textarea
//                     rows={5}
//                     className={`form-textarea ${errors.aboutCompany ? 'has-error' : ''}`}
//                     placeholder="Describe your company's mission, expertise, and what sets you apart..."
//                     value={form.aboutCompany}
//                     onChange={(e) => updateField('aboutCompany', e.target.value)}
//                   />
//                   {errors.aboutCompany && <span className="form-error">{errors.aboutCompany}</span>}
//                 </div>
//               </div>
//             )}

//             {/* TAB 2: Branding & Founder */}
//             {activeTab === 'branding' && (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
//                 <div className="grid-2">
//                   <ImageUploadField
//                     label="Company Logo"
//                     value={form.logoUrl}
//                     onChange={(url) => updateField('logoUrl', url)}
//                   />
//                   <ImageUploadField
//                     label="Founder's Photo"
//                     value={form.founderPhotoUrl}
//                     onChange={(url) => updateField('founderPhotoUrl', url)}
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label">About the Founder (Biography)</label>
//                   <textarea
//                     rows={4}
//                     className="form-textarea"
//                     placeholder="Share the founder's background, qualifications, and vision..."
//                     value={form.aboutFounder}
//                     onChange={(e) => updateField('aboutFounder', e.target.value)}
//                   />
//                 </div>
//               </div>
//             )}

//             {/* TAB 3: Services, Portfolio & Gallery */}
//             {activeTab === 'offerings' && (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
//                 {/* Services */}
//                 <div>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//                     <div>
//                       <h3 style={{ margin: 0, fontSize: '1.05rem' }}>
//                         Services Offered <span style={{ color: 'var(--danger)' }}>*</span>
//                       </h3>
//                       <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
//                         Add your core services with a title and short description.
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="btn btn-secondary btn-sm"
//                       onClick={() => addListItem('services', { title: '', description: '' })}
//                     >
//                       <Plus size={14} /> Add Service
//                     </button>
//                   </div>
//                   {errors.services && (
//                     <div className="form-error" style={{ marginBottom: 10 }}>
//                       {errors.services}
//                     </div>
//                   )}
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//                     {form.services.map((srv, idx) => (
//                       <div
//                         key={idx}
//                         style={{
//                           padding: 14,
//                           border: '1px solid var(--border)',
//                           borderRadius: 'var(--radius-sm)',
//                           background: 'var(--bg)',
//                         }}
//                       >
//                         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
//                           <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
//                             Service #{idx + 1}
//                           </span>
//                           {form.services.length > 1 && (
//                             <button
//                               type="button"
//                               className="btn btn-danger-outline btn-sm"
//                               onClick={() => removeListItem('services', idx)}
//                             >
//                               <Trash2 size={14} /> Remove
//                             </button>
//                           )}
//                         </div>
//                         <div className="grid-2">
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Service title (e.g., 24/7 Emergency Care)"
//                             value={srv.title}
//                             onChange={(e) => updateListItem('services', idx, 'title', e.target.value)}
//                           />
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Short description"
//                             value={srv.description}
//                             onChange={(e) => updateListItem('services', idx, 'description', e.target.value)}
//                           />
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Portfolio Projects */}
//                 <div>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//                     <div>
//                       <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Portfolio / Projects</h3>
//                       <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
//                         Displayed on Professional and Premium templates.
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="btn btn-secondary btn-sm"
//                       onClick={() =>
//                         addListItem('portfolio', { title: '', category: '', description: '', imageUrl: '' })
//                       }
//                     >
//                       <Plus size={14} /> Add Project
//                     </button>
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//                     {form.portfolio.map((proj, idx) => (
//                       <div
//                         key={idx}
//                         style={{
//                           padding: 14,
//                           border: '1px solid var(--border)',
//                           borderRadius: 'var(--radius-sm)',
//                           background: 'var(--bg)',
//                           display: 'flex',
//                           flexDirection: 'column',
//                           gap: 10,
//                         }}
//                       >
//                         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                           <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
//                             Project #{idx + 1}
//                           </span>
//                           {form.portfolio.length > 1 && (
//                             <button
//                               type="button"
//                               className="btn btn-danger-outline btn-sm"
//                               onClick={() => removeListItem('portfolio', idx)}
//                             >
//                               <Trash2 size={14} /> Remove
//                             </button>
//                           )}
//                         </div>
//                         <div className="grid-2">
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Project / Facility title"
//                             value={proj.title}
//                             onChange={(e) => updateListItem('portfolio', idx, 'title', e.target.value)}
//                           />
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Category or Year (e.g., Cardiology Wing)"
//                             value={proj.category}
//                             onChange={(e) => updateListItem('portfolio', idx, 'category', e.target.value)}
//                           />
//                         </div>
//                         <input
//                           type="text"
//                           className="form-input"
//                           placeholder="Brief project outcome or description"
//                           value={proj.description}
//                           onChange={(e) => updateListItem('portfolio', idx, 'description', e.target.value)}
//                         />
//                         <ImageUploadField
//                           label="Project Image (Optional)"
//                           value={proj.imageUrl}
//                           aspect="wide"
//                           onChange={(url) => updateListItem('portfolio', idx, 'imageUrl', url)}
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Image Gallery */}
//                 <div>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//                     <div>
//                       <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Image Gallery</h3>
//                       <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
//                         Upload multiple photos of your facility, team, or products.
//                       </p>
//                     </div>
//                     <input
//                       ref={galleryInputRef}
//                       type="file"
//                       multiple
//                       accept="image/png,image/jpeg,image/webp"
//                       onChange={handleGalleryUpload}
//                       style={{ display: 'none' }}
//                     />
//                     <button
//                       type="button"
//                       className="btn btn-secondary btn-sm"
//                       disabled={uploadingGallery}
//                       onClick={() => galleryInputRef.current?.click()}
//                     >
//                       {uploadingGallery ? <span className="spinner spinner-dark" /> : <Upload size={14} />}
//                       {uploadingGallery ? 'Uploading...' : 'Add Gallery Photos'}
//                     </button>
//                   </div>

//                   {form.galleryUrls.length > 0 ? (
//                     <div
//                       style={{
//                         display: 'grid',
//                         gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
//                         gap: 12,
//                       }}
//                     >
//                       {form.galleryUrls.map((url, idx) => (
//                         <div
//                           key={idx}
//                           style={{
//                             position: 'relative',
//                             borderRadius: 8,
//                             overflow: 'hidden',
//                             border: '1px solid var(--border)',
//                             aspectRatio: '4 / 3',
//                           }}
//                         >
//                           <img
//                             src={url}
//                             alt={`Gallery ${idx + 1}`}
//                             style={{ width: '100%', height: '100%', objectFit: 'cover' }}
//                           />
//                           <button
//                             type="button"
//                             aria-label="Remove gallery photo"
//                             onClick={() => removeGalleryImage(idx)}
//                             style={{
//                               position: 'absolute',
//                               top: 6,
//                               right: 6,
//                               width: 24,
//                               height: 24,
//                               borderRadius: '50%',
//                               border: 'none',
//                               background: 'rgba(220, 38, 38, 0.92)',
//                               color: '#fff',
//                               display: 'grid',
//                               placeItems: 'center',
//                               cursor: 'pointer',
//                             }}
//                           >
//                             <Trash2 size={13} />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     <div
//                       style={{
//                         padding: 20,
//                         border: '1px dashed var(--border-strong)',
//                         borderRadius: 'var(--radius-sm)',
//                         textAlign: 'center',
//                         color: 'var(--text-subtle)',
//                         fontSize: '0.88rem',
//                       }}
//                     >
//                       No gallery photos uploaded yet.
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* TAB 4: Stats & Testimonials */}
//             {activeTab === 'stats' && (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
//                 <div className="grid-2">
//                   <div className="form-group">
//                     <label className="form-label">Total Projects Completed</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="1"
//                       className={`form-input ${errors.totalProjects ? 'has-error' : ''}`}
//                       value={form.totalProjects}
//                       onChange={(e) => updateField('totalProjects', e.target.value)}
//                     />
//                     {errors.totalProjects && <span className="form-error">{errors.totalProjects}</span>}
//                   </div>
//                   <div className="form-group">
//                     <label className="form-label">Total Clients Served</label>
//                     <input
//                       type="number"
//                       min="0"
//                       step="1"
//                       className={`form-input ${errors.totalClients ? 'has-error' : ''}`}
//                       value={form.totalClients}
//                       onChange={(e) => updateField('totalClients', e.target.value)}
//                     />
//                     {errors.totalClients && <span className="form-error">{errors.totalClients}</span>}
//                   </div>
//                 </div>

//                 <div>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//                     <div>
//                       <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Client Testimonials / Reviews</h3>
//                       <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
//                         Displayed on Professional and Premium templates.
//                       </p>
//                     </div>
//                     <button
//                       type="button"
//                       className="btn btn-secondary btn-sm"
//                       onClick={() =>
//                         addListItem('testimonials', { name: '', role: '', rating: 5, quote: '' })
//                       }
//                     >
//                       <Plus size={14} /> Add Review
//                     </button>
//                   </div>
//                   <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
//                     {form.testimonials.map((rev, idx) => (
//                       <div
//                         key={idx}
//                         style={{
//                           padding: 14,
//                           border: '1px solid var(--border)',
//                           borderRadius: 'var(--radius-sm)',
//                           background: 'var(--bg)',
//                           display: 'flex',
//                           flexDirection: 'column',
//                           gap: 10,
//                         }}
//                       >
//                         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                           <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
//                             Testimonial #{idx + 1}
//                           </span>
//                           {form.testimonials.length > 1 && (
//                             <button
//                               type="button"
//                               className="btn btn-danger-outline btn-sm"
//                               onClick={() => removeListItem('testimonials', idx)}
//                             >
//                               <Trash2 size={14} /> Remove
//                             </button>
//                           )}
//                         </div>
//                         <div className="grid-3">
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Client Name"
//                             value={rev.name}
//                             onChange={(e) => updateListItem('testimonials', idx, 'name', e.target.value)}
//                           />
//                           <input
//                             type="text"
//                             className="form-input"
//                             placeholder="Role / City"
//                             value={rev.role}
//                             onChange={(e) => updateListItem('testimonials', idx, 'role', e.target.value)}
//                           />
//                           <select
//                             className="form-select"
//                             value={rev.rating}
//                             onChange={(e) =>
//                               updateListItem('testimonials', idx, 'rating', Number(e.target.value))
//                             }
//                           >
//                             {[5, 4, 3, 2, 1].map((r) => (
//                               <option key={r} value={r}>
//                                 {r} Stars
//                               </option>
//                             ))}
//                           </select>
//                         </div>
//                         <textarea
//                           rows={2}
//                           className="form-textarea"
//                           placeholder="Client review quote..."
//                           value={rev.quote}
//                           onChange={(e) => updateListItem('testimonials', idx, 'quote', e.target.value)}
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* TAB 5: Map & Contact Details */}
//             {activeTab === 'contact' && (
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
//                 <div className="grid-2">
//                   <div className="form-group">
//                     <label className="form-label">
//                       Phone Number <span className="req">*</span>
//                     </label>
//                     <input
//                       type="tel"
//                       className={`form-input ${errors.phone ? 'has-error' : ''}`}
//                       placeholder="+91 98765 43210"
//                       value={form.contactDetails.phone}
//                       onChange={(e) => updateContact('phone', e.target.value)}
//                     />
//                     {errors.phone && <span className="form-error">{errors.phone}</span>}
//                   </div>
//                   <div className="form-group">
//                     <label className="form-label">
//                       Business Email <span className="req">*</span>
//                     </label>
//                     <input
//                       type="email"
//                       className={`form-input ${errors.email ? 'has-error' : ''}`}
//                       placeholder="contact@apexhospital.in"
//                       value={form.contactDetails.email}
//                       onChange={(e) => updateContact('email', e.target.value)}
//                     />
//                     {errors.email && <span className="form-error">{errors.email}</span>}
//                   </div>
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label">
//                     Full Business Address <span className="req">*</span>
//                   </label>
//                   <textarea
//                     rows={2}
//                     className={`form-textarea ${errors.address ? 'has-error' : ''}`}
//                     placeholder="42 MG Road, Indiranagar, Bengaluru, Karnataka 560038"
//                     value={form.contactDetails.address}
//                     onChange={(e) => updateContact('address', e.target.value)}
//                   />
//                   {errors.address && <span className="form-error">{errors.address}</span>}
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label">Google Maps Location (Link, Embed URL, or Address)</label>
//                   <input
//                     type="text"
//                     className="form-input"
//                     placeholder="Paste a Google Maps link or enter city/address for live free embed preview"
//                     value={form.googleMapLink}
//                     onChange={(e) => updateField('googleMapLink', e.target.value)}
//                   />
//                   <GoogleMapPreview
//                     locationInput={form.googleMapLink || form.contactDetails.address}
//                     height={250}
//                   />
//                 </div>

//                 <div>
//                   <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Social Media Links (Optional)</h3>
//                   <div className="grid-2">
//                     <input
//                       type="url"
//                       className="form-input"
//                       placeholder="LinkedIn URL"
//                       value={form.contactDetails.socialLinks.linkedin}
//                       onChange={(e) => updateSocial('linkedin', e.target.value)}
//                     />
//                     <input
//                       type="url"
//                       className="form-input"
//                       placeholder="Instagram URL"
//                       value={form.contactDetails.socialLinks.instagram}
//                       onChange={(e) => updateSocial('instagram', e.target.value)}
//                     />
//                     <input
//                       type="url"
//                       className="form-input"
//                       placeholder="Twitter / X URL"
//                       value={form.contactDetails.socialLinks.twitter}
//                       onChange={(e) => updateSocial('twitter', e.target.value)}
//                     />
//                     <input
//                       type="url"
//                       className="form-input"
//                       placeholder="Facebook URL"
//                       value={form.contactDetails.socialLinks.facebook}
//                       onChange={(e) => updateSocial('facebook', e.target.value)}
//                     />
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Footer Actions */}
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 alignItems: 'center',
//                 flexWrap: 'wrap',
//                 gap: 12,
//                 marginTop: 28,
//                 paddingTop: 20,
//                 borderTop: '1px solid var(--border)',
//               }}
//             >
//               <div style={{ display: 'flex', gap: 8 }}>
//                 {TABS.findIndex((t) => t.id === activeTab) > 0 && (
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => {
//                       const idx = TABS.findIndex((t) => t.id === activeTab);
//                       setActiveTab(TABS[idx - 1].id);
//                     }}
//                   >
//                     Previous Section
//                   </button>
//                 )}
//                 {TABS.findIndex((t) => t.id === activeTab) < TABS.length - 1 && (
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => {
//                       const idx = TABS.findIndex((t) => t.id === activeTab);
//                       setActiveTab(TABS[idx + 1].id);
//                     }}
//                   >
//                     Next Section
//                   </button>
//                 )}
//               </div>

//               <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
//                 {saving ? <span className="spinner" /> : <Save size={18} />}
//                 {saving
//                   ? 'Saving...'
//                   : isEdit
//                   ? 'Save Changes'
//                   : 'Save & Choose Template'}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  Building2,
  Image as ImageIcon,
  Briefcase,
  BarChart3,
  MapPin,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  AlertCircle,
  Upload,
} from 'lucide-react';
import { websiteApi, uploadApi, publicApi } from '../api/endpoints';
import { INDUSTRIES } from '../data/industries';
import ImageUploadField from '../components/ImageUploadField';
import GoogleMapPreview from '../components/GoogleMapPreview';
import { useToast } from '../components/Toast';

const TABS = [
  { id: 'company', label: 'Company Info', icon: Building2 },
  { id: 'branding', label: 'Branding & Founder', icon: ImageIcon },
  { id: 'offerings', label: 'Services, Portfolio & Gallery', icon: Briefcase },
  { id: 'stats', label: 'Stats & Testimonials', icon: BarChart3 },
  { id: 'contact', label: 'Map & Contact Details', icon: MapPin },
];

const INITIAL_FORM = {
  companyName: '',
  tagline: '',
  industry: 'hospital',
  aboutCompany: '',
  logoUrl: '',
  founderPhotoUrl: '',
  aboutFounder: '',
  services: [{ title: '', description: '' }],
  portfolio: [{ title: '', projectLink: '', description: '', imageUrl: '' }],
  galleryUrls: [],
  totalProjects: 0,
  totalClients: 0,
  testimonials: [{ name: '', role: '', rating: 5, quote: '' }],
  googleMapLink: '',
  contactDetails: {
    phone: '',
    email: '',
    address: '',
    socialLinks: {
      website: '',
      linkedin: '',
      instagram: '',
      twitter: '',
      facebook: '',
    },
  },
};

export default function WebsiteFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const galleryInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('company');
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [apiError, setApiError] = useState('');
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    if (!isEdit) {
      setForm(INITIAL_FORM);
      setLoading(false);
      setLoadFailed(false);
      setApiError('');
      setErrors({});
      setActiveTab('company');
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadFailed(false);
      setApiError('');
      try {
        const site = await websiteApi.getById(id);
        let isPublished = false;
        if (site.slug) {
          try {
            const publicSite = await publicApi.getSiteBySlug(site.slug);
            isPublished = publicSite.published === true;
          } catch (err) {
            if (err.status !== 404) throw err;
          }
        }
        if (cancelled) return;
        setForm({
          ...INITIAL_FORM,
          ...site,
          isPublished,
          services: site.services?.length ? site.services : [{ title: '', description: '' }],
          portfolio: site.portfolio?.length
            ? site.portfolio
            : [{ title: '', projectLink: '', description: '', imageUrl: '' }],
          galleryUrls: site.galleryUrls || [],
          testimonials: site.testimonials?.length
            ? site.testimonials
            : [{ name: '', role: '', rating: 5, quote: '' }],
          contactDetails: {
            ...INITIAL_FORM.contactDetails,
            ...(site.contactDetails || {}),
            socialLinks: {
              ...INITIAL_FORM.contactDetails.socialLinks,
              ...(site.contactDetails?.socialLinks || {}),
            },
          },
        });
      } catch (err) {
        if (!cancelled) {
          setLoadFailed(true);
          setApiError(err.message || 'Failed to load website details.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, isEdit]);

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateContact = (field, value) => {
    setForm((prev) => ({
      ...prev,
      contactDetails: { ...prev.contactDetails, [field]: value },
    }));
  };

  const updateSocial = (field, value) => {
    setForm((prev) => ({
      ...prev,
      contactDetails: {
        ...prev.contactDetails,
        socialLinks: { ...prev.contactDetails.socialLinks, [field]: value },
      },
    }));
  };

  // Dynamic list helpers
  const updateListItem = (key, index, field, value) => {
    setForm((prev) => {
      const nextList = [...prev[key]];
      nextList[index] = { ...nextList[index], [field]: value };
      return { ...prev, [key]: nextList };
    });
  };

  const addListItem = (key, template) => {
    setForm((prev) => ({ ...prev, [key]: [...prev[key], template] }));
  };

  const removeListItem = (key, index) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].filter((_, idx) => idx !== index),
    }));
  };

  const handleGalleryUpload = async (e) => {
    const input = e.target;
    const files = Array.from(input.files || []);
    if (!files.length || uploadingGallery) return;

    if (files.length > 10) {
      showToast('Select no more than 10 images per upload.', 'error');
      input.value = '';
      return;
    }

    const validFiles = files.filter((file) => {
      if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        showToast(`Skipped ${file.name}: only PNG, JPEG and WebP are allowed.`, 'error');
        return false;
      }
      if (file.size === 0 || file.size > 5 * 1024 * 1024) {
        showToast(`Skipped ${file.name}: image must be non-empty and at most 5 MB.`, 'error');
        return false;
      }
      return true;
    });

    if (!validFiles.length) {
      input.value = '';
      return;
    }

    setUploadingGallery(true);
    try {
      const result = await uploadApi.uploadGallery(validFiles);
      if (!Array.isArray(result.urls) ||
          result.urls.length !== validFiles.length ||
          result.urls.some((url) => typeof url !== 'string' || !url.startsWith('https://'))) {
        throw new Error('The upload service did not return valid image URLs.');
      }

      setForm((prev) => ({
        ...prev,
        galleryUrls: [...prev.galleryUrls, ...result.urls],
      }));
    } catch (err) {
      showToast(err.message || 'Gallery upload failed.', 'error');
    } finally {
      setUploadingGallery(false);
      input.value = '';
    }
  };

  const removeGalleryImage = (index) => {
    setForm((prev) => ({
      ...prev,
      galleryUrls: prev.galleryUrls.filter((_, i) => i !== index),
    }));
  };

  const validate = () => {
    const next = {};
    let firstInvalidTab = null;
    const mark = (key, msg, tab) => {
      next[key] = msg;
      if (!firstInvalidTab) firstInvalidTab = tab;
    };

    if (!form.companyName.trim()) mark('companyName', 'Company name is required.', 'company');
    if (!form.tagline.trim()) mark('tagline', 'Tagline is required.', 'company');
    if (!INDUSTRIES.some((industry) => industry.key === form.industry)) {
      mark('industry', 'Please select a supported industry.', 'company');
    }
    if (!form.aboutCompany.trim() || form.aboutCompany.trim().length < 20) {
      mark('aboutCompany', 'Please provide at least 20 characters about the company.', 'company');
    }

    const filledServices = form.services.filter(
      (service) => service.title.trim() || service.description.trim()
    );
    if (!filledServices.length || filledServices.some(
      (service) => !service.title.trim() || !service.description.trim()
    )) {
      mark('services', 'Add at least one service. Each service needs a title and description.', 'offerings');
    }

    const filledProjects = form.portfolio.filter(
      (project) => project.title?.trim() || project.description?.trim() ||
        project.imageUrl || project.projectLink?.trim()
    );
    if (filledProjects.some((project) => !project.title?.trim())) {
      mark('portfolio', 'Each portfolio project needs a title.', 'offerings');
    } else if (filledProjects.some((project) => {
      const link = project.projectLink?.trim();
      return link && !/^https?:\/\//i.test(link);
    })) {
      mark('portfolio', 'Project links must start with http:// or https://.', 'offerings');
    }

    const projNum = Number(form.totalProjects);
    const clientNum = Number(form.totalClients);
    if (!Number.isInteger(projNum) || projNum < 0) {
      mark('totalProjects', 'Total projects must be a non-negative integer.', 'stats');
    }
    if (!Number.isInteger(clientNum) || clientNum < 0) {
      mark('totalClients', 'Total clients must be a non-negative integer.', 'stats');
    }

    const filledReviews = form.testimonials.filter(
      (review) => review.name?.trim() || review.role?.trim() || review.quote?.trim()
    );
    if (filledReviews.some((review) =>
      !review.name?.trim() || !review.quote?.trim() ||
      !Number.isInteger(Number(review.rating)) ||
      Number(review.rating) < 1 || Number(review.rating) > 5
    )) {
      mark('testimonials', 'Each review needs a client name, review text and a rating from 1 to 5.', 'stats');
    }

    const phone = form.contactDetails.phone.trim().replace(/[ -]/g, '');
    const email = form.contactDetails.email.trim();
    if (!/^\+?\d{10,15}$/.test(phone)) {
      mark('phone', 'Enter 10 to 15 digits, optionally starting with +.', 'contact');
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      mark('email', 'Enter a valid business email address.', 'contact');
    }
    if (!form.contactDetails.address.trim()) {
      mark('address', 'Full business address is required.', 'contact');
    }

    setErrors(next);
    if (firstInvalidTab) {
      setActiveTab(firstInvalidTab);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saving || uploadingGallery || loadFailed) return;
    setApiError('');
    if (!validate()) {
      showToast('Please fix the highlighted fields before saving.', 'error');
      return;
    }

    const cleanedPayload = {
      ...form,
      companyName: form.companyName.trim(),
      tagline: form.tagline.trim(),
      aboutCompany: form.aboutCompany.trim(),
      aboutFounder: form.aboutFounder.trim(),
      totalProjects: Number(form.totalProjects) || 0,
      totalClients: Number(form.totalClients) || 0,
      services: form.services.filter((s) => s.title.trim()).map((s) => ({
        ...s,
        title: s.title.trim(),
        description: s.description.trim(),
      })),
      portfolio: form.portfolio.filter((p) => p.title.trim()).map((p) => ({
        ...p,
        title: p.title.trim(),
        description: (p.description || '').trim(),
        projectLink: (p.projectLink || '').trim(),
        project_link: (p.projectLink || '').trim() || null,
      })),
      testimonials: form.testimonials.filter((t) => t.name.trim() && t.quote.trim()).map((t) => ({
        ...t,
        name: t.name.trim(),
        role: (t.role || '').trim(),
        quote: t.quote.trim(),
        rating: Number(t.rating),
      })),
      contactDetails: {
        ...form.contactDetails,
        phone: form.contactDetails.phone.trim().replace(/[ -]/g, ''),
        email: form.contactDetails.email.trim(),
        address: form.contactDetails.address.trim(),
      },
      googleMapLink: form.googleMapLink.trim() || form.contactDetails.address.trim(),
    };

    setSaving(true);
    try {
      if (isEdit) {
        await websiteApi.update(id, cleanedPayload);
        showToast('Website details updated successfully!', 'success');
        navigate('/dashboard');
      } else {
        const created = await websiteApi.create(cleanedPayload);
        showToast('Business details saved! Choose your industry template.', 'success');
        navigate(`/websites/${created.id}/templates`);
      }
    } catch (err) {
      setApiError(err.message || 'Failed to save website details.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell">
        <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
          <p style={{ color: 'var(--text-muted)' }}>Loading business details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="container" style={{ maxWidth: 960 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
          <div>
            <Link
              to="/dashboard"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.875rem',
                color: 'var(--text-muted)',
                marginBottom: 6,
              }}
            >
              <ArrowLeft size={15} /> Back to Dashboard
            </Link>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', margin: 0 }}>
              {isEdit ? 'Edit Website Details' : 'Create Business Website'}
            </h1>
          </div>
          {isEdit && form.isPublished && form.slug && (
            <Link to={`/site/${form.slug}`} target="_blank" className="btn btn-secondary btn-sm">
              View Live Site
            </Link>
          )}
        </div>

        {apiError && (
          <div className="alert alert-danger" style={{ marginBottom: 18 }}>
            <AlertCircle size={18} />
            <span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="card">
          <div className="card-body">
            {/* Section Tabs */}
            <div className="tabs-bar" role="tablist">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: Company Info */}
            {activeTab === 'company' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">
                      Company Name <span className="req">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${errors.companyName ? 'has-error' : ''}`}
                      placeholder="e.g., Apex Multispeciality Hospital"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                    />
                    {errors.companyName && <span className="form-error">{errors.companyName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Industry <span className="req">*</span>
                    </label>
                    <select
                      className={`form-select ${errors.industry ? 'has-error' : ''}`}
                      value={form.industry}
                      onChange={(e) => updateField('industry', e.target.value)}
                    >
                      {INDUSTRIES.map((ind) => (
                        <option key={ind.key} value={ind.key}>
                          {ind.label}
                        </option>
                      ))}
                    </select>
                    {errors.industry && <span className="form-error">{errors.industry}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Tagline <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-input ${errors.tagline ? 'has-error' : ''}`}
                    placeholder="e.g., Compassionate Care, Advanced Medicine"
                    value={form.tagline}
                    onChange={(e) => updateField('tagline', e.target.value)}
                  />
                  {errors.tagline && <span className="form-error">{errors.tagline}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    About the Company <span className="req">*</span>
                  </label>
                  <textarea
                    rows={5}
                    className={`form-textarea ${errors.aboutCompany ? 'has-error' : ''}`}
                    placeholder="Describe your company's mission, expertise, and what sets you apart..."
                    value={form.aboutCompany}
                    onChange={(e) => updateField('aboutCompany', e.target.value)}
                  />
                  {errors.aboutCompany && <span className="form-error">{errors.aboutCompany}</span>}
                </div>
              </div>
            )}

            {/* TAB 2: Branding & Founder */}
            {activeTab === 'branding' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div className="grid-2">
                  <ImageUploadField
                    label="Company Logo"
                    value={form.logoUrl}
                    onChange={(url) => updateField('logoUrl', url)}
                  />
                  <ImageUploadField
                    label="Founder's Photo"
                    value={form.founderPhotoUrl}
                    onChange={(url) => updateField('founderPhotoUrl', url)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">About the Founder (Biography)</label>
                  <textarea
                    rows={4}
                    className="form-textarea"
                    placeholder="Share the founder's background, qualifications, and vision..."
                    value={form.aboutFounder}
                    onChange={(e) => updateField('aboutFounder', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* TAB 3: Services, Portfolio & Gallery */}
            {activeTab === 'offerings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                {/* Services */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem' }}>
                        Services Offered <span style={{ color: 'var(--danger)' }}>*</span>
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                        Add your core services with a title and short description.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => addListItem('services', { title: '', description: '' })}
                    >
                      <Plus size={14} /> Add Service
                    </button>
                  </div>
                  {errors.services && (
                    <div className="form-error" style={{ marginBottom: 10 }}>
                      {errors.services}
                    </div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.services.map((srv, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: 14,
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                            Service #{idx + 1}
                          </span>
                          {form.services.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-danger-outline btn-sm"
                              onClick={() => removeListItem('services', idx)}
                            >
                              <Trash2 size={14} /> Remove
                            </button>
                          )}
                        </div>
                        <div className="grid-2">
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Service title (e.g., 24/7 Emergency Care)"
                            value={srv.title}
                            onChange={(e) => updateListItem('services', idx, 'title', e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Short description"
                            value={srv.description}
                            onChange={(e) => updateListItem('services', idx, 'description', e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Portfolio Projects */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Portfolio / Projects</h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                        Displayed on Professional and Premium templates.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        addListItem('portfolio', { title: '', projectLink: '', description: '', imageUrl: '' })
                      }
                    >
                      <Plus size={14} /> Add Project
                    </button>
                  </div>
                  {errors.portfolio && (
                    <div className="form-error">{errors.portfolio}</div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.portfolio.map((proj, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: 14,
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                            Project #{idx + 1}
                          </span>
                          {form.portfolio.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-danger-outline btn-sm"
                              onClick={() => removeListItem('portfolio', idx)}
                            >
                              <Trash2 size={14} /> Remove
                            </button>
                          )}
                        </div>
                        <div className="grid-2">
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Project / Facility title"
                            value={proj.title}
                            onChange={(e) => updateListItem('portfolio', idx, 'title', e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Project link (optional, https://...)"
                            value={proj.projectLink || ''}
                            onChange={(e) => updateListItem('portfolio', idx, 'projectLink', e.target.value)}
                          />
                        </div>
                        <input
                          type="text"
                          className="form-input"
                          placeholder="Brief project outcome or description"
                          value={proj.description}
                          onChange={(e) => updateListItem('portfolio', idx, 'description', e.target.value)}
                        />
                        <ImageUploadField
                          label="Project Image (Optional)"
                          value={proj.imageUrl}
                          aspect="wide"
                          onChange={(url) => updateListItem('portfolio', idx, 'imageUrl', url)}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Image Gallery */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Image Gallery</h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                        Upload multiple photos of your facility, team, or products.
                      </p>
                    </div>
                    <input
                      ref={galleryInputRef}
                      type="file"
                      multiple
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleGalleryUpload}
                      style={{ display: 'none' }}
                    />
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={uploadingGallery}
                      onClick={() => galleryInputRef.current?.click()}
                    >
                      {uploadingGallery ? <span className="spinner spinner-dark" /> : <Upload size={14} />}
                      {uploadingGallery ? 'Uploading...' : 'Add Gallery Photos'}
                    </button>
                  </div>

                  {form.galleryUrls.length > 0 ? (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                        gap: 12,
                      }}
                    >
                      {form.galleryUrls.map((url, idx) => (
                        <div
                          key={idx}
                          style={{
                            position: 'relative',
                            borderRadius: 8,
                            overflow: 'hidden',
                            border: '1px solid var(--border)',
                            aspectRatio: '4 / 3',
                          }}
                        >
                          <img
                            src={url}
                            alt={`Gallery ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <button
                            type="button"
                            aria-label="Remove gallery photo"
                            onClick={() => removeGalleryImage(idx)}
                            style={{
                              position: 'absolute',
                              top: 6,
                              right: 6,
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              border: 'none',
                              background: 'rgba(220, 38, 38, 0.92)',
                              color: '#fff',
                              display: 'grid',
                              placeItems: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: 20,
                        border: '1px dashed var(--border-strong)',
                        borderRadius: 'var(--radius-sm)',
                        textAlign: 'center',
                        color: 'var(--text-subtle)',
                        fontSize: '0.88rem',
                      }}
                    >
                      No gallery photos uploaded yet.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB 4: Stats & Testimonials */}
            {activeTab === 'stats' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Total Projects Completed</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      className={`form-input ${errors.totalProjects ? 'has-error' : ''}`}
                      value={form.totalProjects}
                      onChange={(e) => updateField('totalProjects', e.target.value)}
                    />
                    {errors.totalProjects && <span className="form-error">{errors.totalProjects}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Total Clients Served</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      className={`form-input ${errors.totalClients ? 'has-error' : ''}`}
                      value={form.totalClients}
                      onChange={(e) => updateField('totalClients', e.target.value)}
                    />
                    {errors.totalClients && <span className="form-error">{errors.totalClients}</span>}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.05rem' }}>Client Testimonials / Reviews</h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                        Displayed on Professional and Premium templates.
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() =>
                        addListItem('testimonials', { name: '', role: '', rating: 5, quote: '' })
                      }
                    >
                      <Plus size={14} /> Add Review
                    </button>
                  </div>
                  {errors.testimonials && (
                    <div className="form-error">{errors.testimonials}</div>
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {form.testimonials.map((rev, idx) => (
                      <div
                        key={idx}
                        style={{
                          padding: 14,
                          border: '1px solid var(--border)',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 10,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                            Testimonial #{idx + 1}
                          </span>
                          {form.testimonials.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-danger-outline btn-sm"
                              onClick={() => removeListItem('testimonials', idx)}
                            >
                              <Trash2 size={14} /> Remove
                            </button>
                          )}
                        </div>
                        <div className="grid-3">
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Client Name"
                            value={rev.name}
                            onChange={(e) => updateListItem('testimonials', idx, 'name', e.target.value)}
                          />
                          <input
                            type="text"
                            className="form-input"
                            placeholder="Role / Company"
                            value={rev.role}
                            onChange={(e) => updateListItem('testimonials', idx, 'role', e.target.value)}
                          />
                          <select
                            className="form-select"
                            value={rev.rating}
                            onChange={(e) =>
                              updateListItem('testimonials', idx, 'rating', Number(e.target.value))
                            }
                          >
                            {[5, 4, 3, 2, 1].map((r) => (
                              <option key={r} value={r}>
                                {r} Stars
                              </option>
                            ))}
                          </select>
                        </div>
                        <textarea
                          rows={2}
                          className="form-textarea"
                          placeholder="Client review quote..."
                          value={rev.quote}
                          onChange={(e) => updateListItem('testimonials', idx, 'quote', e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Map & Contact Details */}
            {activeTab === 'contact' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">
                      Phone Number <span className="req">*</span>
                    </label>
                    <input
                      type="tel"
                      className={`form-input ${errors.phone ? 'has-error' : ''}`}
                      placeholder="+91 98765 43210"
                      value={form.contactDetails.phone}
                      onChange={(e) => updateContact('phone', e.target.value)}
                    />
                    {errors.phone && <span className="form-error">{errors.phone}</span>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Business Email <span className="req">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-input ${errors.email ? 'has-error' : ''}`}
                      placeholder="contact@apexhospital.in"
                      value={form.contactDetails.email}
                      onChange={(e) => updateContact('email', e.target.value)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Full Business Address <span className="req">*</span>
                  </label>
                  <textarea
                    rows={2}
                    className={`form-textarea ${errors.address ? 'has-error' : ''}`}
                    placeholder="42 MG Road, Indiranagar, Bengaluru, Karnataka 560038"
                    value={form.contactDetails.address}
                    onChange={(e) => updateContact('address', e.target.value)}
                  />
                  {errors.address && <span className="form-error">{errors.address}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Google Maps Location (Link, Embed URL, or Address)</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Paste a Google Maps link or enter city/address for live free embed preview"
                    value={form.googleMapLink}
                    onChange={(e) => updateField('googleMapLink', e.target.value)}
                  />
                  <GoogleMapPreview
                    locationInput={form.googleMapLink || form.contactDetails.address}
                    height={250}
                  />
                </div>

                <div>
                  <h3 style={{ margin: '0 0 12px', fontSize: '1rem' }}>Social Media Links (Optional)</h3>
                  <div className="grid-2">
                    <input
                      type="url"
                      className="form-input"
                      placeholder="LinkedIn URL"
                      value={form.contactDetails.socialLinks.linkedin}
                      onChange={(e) => updateSocial('linkedin', e.target.value)}
                    />
                    <input
                      type="url"
                      className="form-input"
                      placeholder="Instagram URL"
                      value={form.contactDetails.socialLinks.instagram}
                      onChange={(e) => updateSocial('instagram', e.target.value)}
                    />
                    <input
                      type="url"
                      className="form-input"
                      placeholder="Twitter / X URL"
                      value={form.contactDetails.socialLinks.twitter}
                      onChange={(e) => updateSocial('twitter', e.target.value)}
                    />
                    <input
                      type="url"
                      className="form-input"
                      placeholder="Facebook URL"
                      value={form.contactDetails.socialLinks.facebook}
                      onChange={(e) => updateSocial('facebook', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Footer Actions */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 12,
                marginTop: 28,
                paddingTop: 20,
                borderTop: '1px solid var(--border)',
              }}
            >
              <div style={{ display: 'flex', gap: 8 }}>
                {TABS.findIndex((t) => t.id === activeTab) > 0 && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      const idx = TABS.findIndex((t) => t.id === activeTab);
                      setActiveTab(TABS[idx - 1].id);
                    }}
                  >
                    Previous Section
                  </button>
                )}
                {TABS.findIndex((t) => t.id === activeTab) < TABS.length - 1 && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      const idx = TABS.findIndex((t) => t.id === activeTab);
                      setActiveTab(TABS[idx + 1].id);
                    }}
                  >
                    Next Section
                  </button>
                )}
              </div>

              <button type="submit" className="btn btn-primary btn-lg" disabled={saving || uploadingGallery || loadFailed}>
                {saving ? <span className="spinner" /> : <Save size={18} />}
                {saving
                  ? 'Saving...'
                  : isEdit
                  ? 'Save Changes'
                  : 'Save & Choose Template'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
