// import { useEffect, useState, useCallback, useMemo } from 'react';
// import { Link } from 'react-router-dom';
// import {
//   Plus,
//   Edit3,
//   ExternalLink,
//   Copy,
//   Check,
//   LayoutTemplate,
//   AlertCircle,
//   Globe,
//   RefreshCw,
//   Search,
//   CheckCircle2,
//   Clock,
//   Briefcase,
//   Image as ImageIcon,
//   MessageSquareQuote,
//   Phone,
//   MapPin,
//   UserCheck,
//   Layers,
// } from 'lucide-react';
// import { websiteApi, publicApi } from '../api/endpoints';
// import { getIndustryTheme } from '../data/industries';
// import { useAuth } from '../context/AuthContext';
// import { useToast } from '../components/Toast';

// export default function DashboardPage() {
//   const { user } = useAuth();
//   const { showToast } = useToast();
//   const [websites, setWebsites] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [copiedId, setCopiedId] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');

//   const loadWebsites = useCallback(async () => {
//     setLoading(true);
//     setError('');

//     try {
//       const data = await websiteApi.list();

//       const updatedWebsites = await Promise.all(
//         data.map(async (site) => {
//           if (!site.slug) {
//             return {
//               ...site,
//               isPublished: false,
//               selectedTemplateId: null,
//               selectedTemplate: null,
//             };
//           }

//           try {
//             const publicSite = await publicApi.getSiteBySlug(site.slug);
//             const published = publicSite.published === true;

//             return {
//               ...site,
//               isPublished: published,
//               selectedTemplateId: published
//                 ? publicSite.template?.id
//                 : null,
//               selectedTemplate: published && publicSite.template
//                 ? {
//                     id: publicSite.template.id,
//                     tierName: publicSite.template.tier_name,
//                     price: Number(publicSite.template.price),
//                   }
//                 : null,
//             };
//           } catch (err) {
//             if (err.status === 404) {
//               return {
//                 ...site,
//                 isPublished: false,
//                 selectedTemplateId: null,
//                 selectedTemplate: null,
//               };
//             }

//             throw err;
//           }
//         })
//       );

//       setWebsites(updatedWebsites);
//     } catch (err) {
//       setError(err.message || 'Failed to load your websites.');
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadWebsites();
//   }, [loadWebsites]);

//   const handleCopyUrl = async (site) => {
//     const url = `${window.location.origin}/site/${site.slug}`;
//     try {
//       await navigator.clipboard.writeText(url);
//       setCopiedId(site.id);
//       showToast('Public URL copied to clipboard!', 'success');
//       setTimeout(() => setCopiedId(null), 2000);
//     } catch {
//       showToast('Could not copy automatically. Please copy from the link.', 'error');
//     }
//   };

//   const publishedCount = websites.filter((w) => w.isPublished).length;
//   const draftCount = websites.length - publishedCount;
//   const totalClientsReached = websites.reduce((sum, w) => sum + (Number(w.totalClients) || 0), 0);

//   const filteredWebsites = useMemo(() => {
//     return websites.filter((site) => {
//       if (statusFilter === 'published' && !site.isPublished) return false;
//       if (statusFilter === 'draft' && site.isPublished) return false;
//       if (searchQuery.trim()) {
//         const q = searchQuery.toLowerCase();
//         const theme = getIndustryTheme(site.industry);
//         const matchesName = (site.companyName || '').toLowerCase().includes(q);
//         const matchesTagline = (site.tagline || '').toLowerCase().includes(q);
//         const matchesIndustry = theme.label.toLowerCase().includes(q);
//         if (!matchesName && !matchesTagline && !matchesIndustry) return false;
//       }
//       return true;
//     });
//   }, [websites, statusFilter, searchQuery]);

//   const initials = (user?.name || 'U')
//     .split(' ')
//     .map((p) => p[0])
//     .join('')
//     .slice(0, 2)
//     .toUpperCase();

//   return (
//     <div className="page-shell">
//       <div className="container">
//         {/* Welcome Header Banner */}
//         <div
//           className="card"
//           style={{
//             marginBottom: 24,
//             background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #1d4ed8 100%)',
//             color: '#ffffff',
//             border: 'none',
//           }}
//         >
//           <div
//             className="card-body"
//             style={{
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               flexWrap: 'wrap',
//               gap: 20,
//               padding: '28px 28px',
//             }}
//           >
//             <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
//               <div
//                 style={{
//                   width: 54,
//                   height: 54,
//                   borderRadius: 14,
//                   background: 'rgba(255,255,255,0.16)',
//                   border: '1px solid rgba(255,255,255,0.25)',
//                   display: 'grid',
//                   placeItems: 'center',
//                   fontWeight: 800,
//                   fontSize: '1.15rem',
//                   flexShrink: 0,
//                 }}
//               >
//                 {initials}
//               </div>
//               <div>
//                 <div style={{ fontSize: '0.78rem', opacity: 0.8, fontWeight: 600, letterSpacing: '0.04em' }}>
//                   CLIENT WORKSPACE
//                 </div>
//                 <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: '2px 0 4px' }}>
//                   Welcome back, {user?.name}
//                 </h1>
//                 <div style={{ fontSize: '0.88rem', opacity: 0.82 }}>{user?.email}</div>
//               </div>
//             </div>

//             <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
//               <button
//                 type="button"
//                 className="btn btn-sm"
//                 onClick={loadWebsites}
//                 disabled={loading}
//                 style={{
//                   background: 'rgba(255,255,255,0.12)',
//                   color: '#fff',
//                   border: '1px solid rgba(255,255,255,0.22)',
//                 }}
//               >
//                 <RefreshCw size={15} />
//                 Refresh
//               </button>
//               <Link
//                 to="/websites/new"
//                 className="btn"
//                 style={{ background: '#ffffff', color: '#0f172a' }}
//               >
//                 <Plus size={18} />
//                 Create New Website
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* 4 KPI Summary Cards */}
//         <div className="grid-4" style={{ marginBottom: 26 }}>
//           <div className="card">
//             <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//               <div>
//                 <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
//                   TOTAL WEBSITES
//                 </div>
//                 <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>{websites.length}</div>
//               </div>
//               <div className="badge badge-primary" style={{ padding: 10, borderRadius: 10 }}>
//                 <Layers size={20} />
//               </div>
//             </div>
//           </div>

//           <div className="card">
//             <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//               <div>
//                 <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
//                   LIVE PUBLISHED
//                 </div>
//                 <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4, color: 'var(--success)' }}>
//                   {publishedCount}
//                 </div>
//               </div>
//               <div className="badge badge-success" style={{ padding: 10, borderRadius: 10 }}>
//                 <CheckCircle2 size={20} />
//               </div>
//             </div>
//           </div>

//           <div className="card">
//             <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//               <div>
//                 <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
//                   DRAFTS PENDING
//                 </div>
//                 <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4, color: 'var(--warning)' }}>
//                   {draftCount}
//                 </div>
//               </div>
//               <div className="badge badge-warning" style={{ padding: 10, borderRadius: 10 }}>
//                 <Clock size={20} />
//               </div>
//             </div>
//           </div>

//           <div className="card">
//             <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//               <div>
//                 <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
//                   CLIENTS TRACKED
//                 </div>
//                 <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>
//                   {totalClientsReached.toLocaleString('en-IN')}
//                 </div>
//               </div>
//               <div className="badge badge-neutral" style={{ padding: 10, borderRadius: 10 }}>
//                 <UserCheck size={20} />
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Search & Filter Toolbar */}
//         <div
//           className="card"
//           style={{ marginBottom: 22 }}
//         >
//           <div
//             className="card-body"
//             style={{
//               padding: '14px 18px',
//               display: 'flex',
//               justifyContent: 'space-between',
//               alignItems: 'center',
//               flexWrap: 'wrap',
//               gap: 14,
//             }}
//           >
//             <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
//               <Search
//                 size={16}
//                 style={{
//                   position: 'absolute',
//                   left: 12,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   color: 'var(--text-subtle)',
//                 }}
//               />
//               <input
//                 type="text"
//                 className="form-input"
//                 style={{ paddingLeft: 36 }}
//                 placeholder="Search by company name or industry..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//               />
//             </div>

//             <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
//               {[
//                 { key: 'all', label: `All (${websites.length})` },
//                 { key: 'published', label: `Published (${publishedCount})` },
//                 { key: 'draft', label: `Drafts (${draftCount})` },
//               ].map((tab) => (
//                 <button
//                   key={tab.key}
//                   type="button"
//                   className={`btn btn-sm ${statusFilter === tab.key ? 'btn-primary' : 'btn-secondary'}`}
//                   onClick={() => setStatusFilter(tab.key)}
//                 >
//                   {tab.label}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Websites List */}
//         {loading ? (
//           <div className="card">
//             <div className="card-body" style={{ textAlign: 'center', padding: '56px 24px' }}>
//               <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
//               <p style={{ margin: 0, color: 'var(--text-muted)' }}>Loading your websites...</p>
//             </div>
//           </div>
//         ) : error ? (
//           <div className="alert alert-danger" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
//             <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//               <AlertCircle size={18} />
//               <span>{error}</span>
//             </div>
//             <button type="button" className="btn btn-secondary btn-sm" onClick={loadWebsites}>
//               <RefreshCw size={14} />
//               Retry
//             </button>
//           </div>
//         ) : websites.length === 0 ? (
//           <div className="card" style={{ marginBottom: 28 }}>
//             <div className="card-body" style={{ textAlign: 'center', padding: '64px 24px' }}>
//               <div
//                 style={{
//                   width: 56,
//                   height: 56,
//                   borderRadius: 14,
//                   background: 'var(--primary-soft)',
//                   color: 'var(--primary)',
//                   display: 'grid',
//                   placeItems: 'center',
//                   margin: '0 auto 16px',
//                 }}
//               >
//                 <Globe size={28} />
//               </div>
//               <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>No websites created yet</h2>
//               <p style={{ margin: '0 auto 24px', maxWidth: 460, color: 'var(--text-muted)' }}>
//                 Fill out your business details, choose an industry-matched template tier, and publish your
//                 live website in minutes.
//               </p>
//               <Link to="/websites/new" className="btn btn-primary btn-lg">
//                 <Plus size={18} />
//                 Create Your First Website
//               </Link>
//             </div>
//           </div>
//         ) : filteredWebsites.length === 0 ? (
//           <div className="card" style={{ marginBottom: 28 }}>
//             <div className="card-body" style={{ textAlign: 'center', padding: '48px 24px' }}>
//               <p style={{ margin: '0 0 12px', color: 'var(--text-muted)' }}>
//                 No websites match your current search or filter.
//               </p>
//               <button
//                 type="button"
//                 className="btn btn-secondary btn-sm"
//                 onClick={() => {
//                   setSearchQuery('');
//                   setStatusFilter('all');
//                 }}
//               >
//                 Clear Filters
//               </button>
//             </div>
//           </div>
//         ) : (
//           <div className="grid-2" style={{ marginBottom: 28 }}>
//             {filteredWebsites.map((site) => {
//               const theme = getIndustryTheme(site.industry);
//               const tier = site.selectedTemplate || null;
//               const publicPath = site.slug ? `/site/${site.slug}` : null;
//               const servicesCount = (site.services || []).filter((s) => s.title?.trim()).length;
//               const projectsCount = (site.portfolio || []).filter((p) => p.title?.trim()).length;
//               const galleryCount = (site.galleryUrls || []).length;
//               const reviewsCount = (site.testimonials || []).filter((t) => t.quote?.trim()).length;

//               return (
//                 <div
//                   key={site.id}
//                   className="card"
//                   style={{ borderTop: `4px solid ${theme.primaryColor}` }}
//                 >
//                   <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
//                     <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
//                         {site.logoUrl ? (
//                           <img
//                             src={site.logoUrl}
//                             alt={site.companyName}
//                             style={{
//                               width: 50,
//                               height: 50,
//                               borderRadius: 10,
//                               objectFit: 'cover',
//                               border: '1px solid var(--border)',
//                             }}
//                           />
//                         ) : (
//                           <div
//                             style={{
//                               width: 50,
//                               height: 50,
//                               borderRadius: 10,
//                               background: theme.softBg,
//                               color: theme.primaryColor,
//                               display: 'grid',
//                               placeItems: 'center',
//                               fontWeight: 800,
//                               fontSize: '1.15rem',
//                             }}
//                           >
//                             {(site.companyName || 'B')[0].toUpperCase()}
//                           </div>
//                         )}
//                         <div>
//                           <h3 style={{ margin: '0 0 2px', fontSize: '1.12rem' }}>{site.companyName}</h3>
//                           <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
//                             {site.tagline || theme.label}
//                           </p>
//                         </div>
//                       </div>
//                       <span className={`badge ${site.isPublished ? 'badge-success' : 'badge-warning'}`}>
//                         {site.isPublished ? 'Published' : 'Draft'}
//                       </span>
//                     </div>

//                     <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
//                       <span
//                         className="badge"
//                         style={{ background: theme.softBg, color: theme.primaryColor }}
//                       >
//                         {theme.label}
//                       </span>
//                       {tier ? (
//                         <span className="badge badge-neutral">
//                           {tier.tierName} (₹{tier.price.toLocaleString('en-IN')}/-)
//                         </span>
//                       ) : (
//                         <span className="badge badge-neutral">No Tier Selected</span>
//                       )}
//                     </div>

//                     {/* Profile Content Summary */}
//                     <div
//                       style={{
//                         display: 'grid',
//                         gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
//                         gap: 8,
//                         padding: '12px 14px',
//                         background: 'var(--bg)',
//                         borderRadius: 'var(--radius-sm)',
//                         border: '1px solid var(--border)',
//                         fontSize: '0.82rem',
//                         color: 'var(--text-muted)',
//                       }}
//                     >
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//                         <Briefcase size={14} color="var(--primary)" />
//                         <span>{servicesCount} Services · {projectsCount} Projects</span>
//                       </div>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//                         <ImageIcon size={14} color="var(--primary)" />
//                         <span>{galleryCount} Gallery Photos</span>
//                       </div>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//                         <MessageSquareQuote size={14} color="var(--primary)" />
//                         <span>{reviewsCount} Testimonials</span>
//                       </div>
//                       <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
//                         {site.googleMapLink ? <MapPin size={14} color="var(--success)" /> : <Phone size={14} />}
//                         <span>{site.contactDetails?.phone || 'No phone added'}</span>
//                       </div>
//                     </div>

//                     {site.isPublished && publicPath && (
//                       <div
//                         style={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           gap: 8,
//                           padding: '10px 12px',
//                           background: 'var(--surface-muted)',
//                           borderRadius: 'var(--radius-sm)',
//                           border: '1px solid var(--border)',
//                         }}
//                       >
//                         <code
//                           style={{
//                             fontSize: '0.82rem',
//                             color: 'var(--primary)',
//                             overflow: 'hidden',
//                             textOverflow: 'ellipsis',
//                             whiteSpace: 'nowrap',
//                           }}
//                         >
//                           {window.location.origin}
//                           {publicPath}
//                         </code>
//                         <button
//                           type="button"
//                           className="btn btn-secondary btn-sm"
//                           onClick={() => handleCopyUrl(site)}
//                         >
//                           {copiedId === site.id ? <Check size={14} /> : <Copy size={14} />}
//                           {copiedId === site.id ? 'Copied' : 'Copy'}
//                         </button>
//                       </div>
//                     )}

//                     <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
//                       <Link to={`/websites/${site.id}/edit`} className="btn btn-secondary btn-sm">
//                         <Edit3 size={15} />
//                         Edit Details
//                       </Link>
//                       <Link to={`/websites/${site.id}/templates`} className="btn btn-primary btn-sm">
//                         <LayoutTemplate size={15} />
//                         {site.isPublished ? 'Change Tier' : 'Select Template & Publish'}
//                       </Link>
//                       {site.isPublished && publicPath && (
//                         <Link
//                           to={publicPath}
//                           target="_blank"
//                           rel="noreferrer"
//                           className="btn btn-success btn-sm"
//                         >
//                           <ExternalLink size={15} />
//                           View Live Site
//                         </Link>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}

//         {/* Bottom Sections: Account Details & Publishing Workflow */}
//         <div className="grid-2">
//           <div className="card">
//             <div className="card-body">
//               <h2 style={{ fontSize: '1.08rem', margin: '0 0 14px' }}>Account &amp; Session Overview</h2>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Account Name</span>
//                   <strong>{user?.name}</strong>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Registered Email</span>
//                   <strong>{user?.email}</strong>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Session Isolation</span>
//                   <span className="badge badge-success">Active (Tab-Isolated)</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="card">
//             <div className="card-body">
//               <h2 style={{ fontSize: '1.08rem', margin: '0 0 14px' }}>Publishing Checklist</h2>
//               <ol
//                 style={{
//                   margin: 0,
//                   paddingLeft: 18,
//                   display: 'flex',
//                   flexDirection: 'column',
//                   gap: 8,
//                   fontSize: '0.88rem',
//                   color: 'var(--text-muted)',
//                 }}
//               >
//                 <li>Create a business profile with logo, services, gallery, stats &amp; map link.</li>
//                 <li>Select one of the 4 industry-matched template tiers (₹999 – ₹3,999).</li>
//                 <li>Complete checkout to generate your unique <code>/site/:slug</code> URL.</li>
//                 <li>Return anytime to click <strong>Edit Details</strong> and update your live site.</li>
//               </ol>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  ExternalLink,
  Copy,
  Check,
  LayoutTemplate,
  AlertCircle,
  Globe,
  RefreshCw,
  Search,
  CheckCircle2,
  Clock,
  Briefcase,
  Image as ImageIcon,
  MessageSquareQuote,
  Phone,
  MapPin,
  UserCheck,
  Layers,
  Trash2,
} from 'lucide-react';
import { websiteApi, publicApi } from '../api/endpoints';
import { getIndustryTheme } from '../data/industries';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [websites, setWebsites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deletingId, setDeletingId] = useState(null);
  const deleteLock = useRef(false);

  const loadWebsites = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await websiteApi.list();

      const updatedWebsites = await Promise.all(
        data.map(async (site) => {
          if (!site.slug) {
            return {
              ...site,
              isPublished: false,
              selectedTemplateId: null,
              selectedTemplate: null,
            };
          }

          try {
            const publicSite = await publicApi.getSiteBySlug(site.slug);
            const published = publicSite.published === true;

            return {
              ...site,
              isPublished: published,
              selectedTemplateId: published
                ? publicSite.template?.id
                : null,
              selectedTemplate: published && publicSite.template
                ? {
                    id: publicSite.template.id,
                    tierName: publicSite.template.tier_name,
                    price: Number(publicSite.template.price),
                  }
                : null,
            };
          } catch (err) {
            if (err.status === 404) {
              return {
                ...site,
                isPublished: false,
                selectedTemplateId: null,
                selectedTemplate: null,
              };
            }

            throw err;
          }
        })
      );

      setWebsites(updatedWebsites);
    } catch (err) {
      setError(err.message || 'Failed to load your websites.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWebsites();
  }, [loadWebsites]);

  const handleCopyUrl = async (site) => {
    const url = `${window.location.origin}/site/${site.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(site.id);
      showToast('Public URL copied to clipboard!', 'success');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      showToast('Could not copy automatically. Please copy from the link.', 'error');
    }
  };

  const handleDeleteWebsite = async (site) => {
    if (deleteLock.current) return;

    const confirmed = window.confirm(
      'Permanently delete "' + site.companyName + '"? ' +
      'Its saved website data and associated payment history may be deleted. Any published link will stop working. ' +
      'This action cannot be undone.'
    );

    if (!confirmed) return;

    deleteLock.current = true;
    setDeletingId(site.id);

    try {
      await websiteApi.delete(site.id);

      setWebsites((previous) =>
        previous.filter((item) => item.id !== site.id)
      );

      showToast('Website deleted successfully.', 'success');
      await loadWebsites();
    } catch (err) {
      showToast(
        err.message || 'Could not delete website. Please refresh and try again.',
        'error'
      );
    } finally {
      deleteLock.current = false;
      setDeletingId(null);
    }
  };

  const publishedCount = websites.filter((w) => w.isPublished).length;
  const draftCount = websites.length - publishedCount;
  const totalClientsReached = websites.reduce((sum, w) => sum + (Number(w.totalClients) || 0), 0);

  const filteredWebsites = useMemo(() => {
    return websites.filter((site) => {
      if (statusFilter === 'published' && !site.isPublished) return false;
      if (statusFilter === 'draft' && site.isPublished) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const theme = getIndustryTheme(site.industry);
        const matchesName = (site.companyName || '').toLowerCase().includes(q);
        const matchesTagline = (site.tagline || '').toLowerCase().includes(q);
        const matchesIndustry = theme.label.toLowerCase().includes(q);
        if (!matchesName && !matchesTagline && !matchesIndustry) return false;
      }
      return true;
    });
  }, [websites, statusFilter, searchQuery]);

  const initials = (user?.name || 'U')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="page-shell">
      <div className="container">
        {/* Welcome Header Banner */}
        <div
          className="card"
          style={{
            marginBottom: 24,
            background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 65%, #1d4ed8 100%)',
            color: '#ffffff',
            border: 'none',
          }}
        >
          <div
            className="card-body"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 20,
              padding: '28px 28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  background: 'rgba(255,255,255,0.16)',
                  border: '1px solid rgba(255,255,255,0.25)',
                  display: 'grid',
                  placeItems: 'center',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  flexShrink: 0,
                }}
              >
                {initials}
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', opacity: 0.8, fontWeight: 600, letterSpacing: '0.04em' }}>
                  CLIENT WORKSPACE
                </div>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', margin: '2px 0 4px' }}>
                  Welcome back, {user?.name}
                </h1>
                <div style={{ fontSize: '0.88rem', opacity: 0.82 }}>{user?.email}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={loadWebsites}
                disabled={loading || deletingId !== null}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.22)',
                }}
              >
                <RefreshCw size={15} />
                Refresh
              </button>
              <Link
                to="/websites/new"
                className="btn"
                style={{ background: '#ffffff', color: '#0f172a' }}
              >
                <Plus size={18} />
                Create New Website
              </Link>
            </div>
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid-4" style={{ marginBottom: 26 }}>
          <div className="card">
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
                  TOTAL WEBSITES
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>{websites.length}</div>
              </div>
              <div className="badge badge-primary" style={{ padding: 10, borderRadius: 10 }}>
                <Layers size={20} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
                  LIVE PUBLISHED
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4, color: 'var(--success)' }}>
                  {publishedCount}
                </div>
              </div>
              <div className="badge badge-success" style={{ padding: 10, borderRadius: 10 }}>
                <CheckCircle2 size={20} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
                  DRAFTS PENDING
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4, color: 'var(--warning)' }}>
                  {draftCount}
                </div>
              </div>
              <div className="badge badge-warning" style={{ padding: 10, borderRadius: 10 }}>
                <Clock size={20} />
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: 700 }}>
                  CLIENTS TRACKED
                </div>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, marginTop: 4 }}>
                  {totalClientsReached.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="badge badge-neutral" style={{ padding: 10, borderRadius: 10 }}>
                <UserCheck size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div
          className="card"
          style={{ marginBottom: 22 }}
        >
          <div
            className="card-body"
            style={{
              padding: '14px 18px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 14,
            }}
          >
            <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-subtle)',
                }}
              />
              <input
                type="text"
                className="form-input"
                style={{ paddingLeft: 36 }}
                placeholder="Search by company name or industry..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {[
                { key: 'all', label: `All (${websites.length})` },
                { key: 'published', label: `Published (${publishedCount})` },
                { key: 'draft', label: `Drafts (${draftCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`btn btn-sm ${statusFilter === tab.key ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setStatusFilter(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Websites List */}
        {loading ? (
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '56px 24px' }}>
              <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>Loading your websites...</p>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-danger" style={{ justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadWebsites}>
              <RefreshCw size={14} />
              Retry
            </button>
          </div>
        ) : websites.length === 0 ? (
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-body" style={{ textAlign: 'center', padding: '64px 24px' }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'grid',
                  placeItems: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <Globe size={28} />
              </div>
              <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem' }}>No websites created yet</h2>
              <p style={{ margin: '0 auto 24px', maxWidth: 460, color: 'var(--text-muted)' }}>
                Fill out your business details, choose an industry-matched template tier, and publish your
                live website in minutes.
              </p>
              <Link to="/websites/new" className="btn btn-primary btn-lg">
                <Plus size={18} />
                Create Your First Website
              </Link>
            </div>
          </div>
        ) : filteredWebsites.length === 0 ? (
          <div className="card" style={{ marginBottom: 28 }}>
            <div className="card-body" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <p style={{ margin: '0 0 12px', color: 'var(--text-muted)' }}>
                No websites match your current search or filter.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('all');
                }}
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          <div className="grid-2" style={{ marginBottom: 28 }}>
            {filteredWebsites.map((site) => {
              const theme = getIndustryTheme(site.industry);
              const tier = site.selectedTemplate || null;
              const publicPath = site.slug ? `/site/${site.slug}` : null;
              const servicesCount = (site.services || []).filter((s) => s.title?.trim()).length;
              const projectsCount = (site.portfolio || []).filter((p) => p.title?.trim()).length;
              const galleryCount = (site.galleryUrls || []).length;
              const reviewsCount = (site.testimonials || []).filter((t) => t.quote?.trim()).length;

              return (
                <div
                  key={site.id}
                  className="card"
                  style={{ borderTop: `4px solid ${theme.primaryColor}` }}
                >
                  <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {site.logoUrl ? (
                          <img
                            src={site.logoUrl}
                            alt={site.companyName}
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: 10,
                              objectFit: 'cover',
                              border: '1px solid var(--border)',
                            }}
                          />
                        ) : (
                          <div
                            style={{
                              width: 50,
                              height: 50,
                              borderRadius: 10,
                              background: theme.softBg,
                              color: theme.primaryColor,
                              display: 'grid',
                              placeItems: 'center',
                              fontWeight: 800,
                              fontSize: '1.15rem',
                            }}
                          >
                            {(site.companyName || 'B')[0].toUpperCase()}
                          </div>
                        )}
                        <div>
                          <h3 style={{ margin: '0 0 2px', fontSize: '1.12rem' }}>{site.companyName}</h3>
                          <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                            {site.tagline || theme.label}
                          </p>
                        </div>
                      </div>
                      <span className={`badge ${site.isPublished ? 'badge-success' : 'badge-warning'}`}>
                        {site.isPublished ? 'Published' : 'Draft'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      <span
                        className="badge"
                        style={{ background: theme.softBg, color: theme.primaryColor }}
                      >
                        {theme.label}
                      </span>
                      {tier ? (
                        <span className="badge badge-neutral">
                          {tier.tierName} (₹{tier.price.toLocaleString('en-IN')}/-)
                        </span>
                      ) : (
                        <span className="badge badge-neutral">No Tier Selected</span>
                      )}
                    </div>

                    {/* Profile Content Summary */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                        gap: 8,
                        padding: '12px 14px',
                        background: 'var(--bg)',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--border)',
                        fontSize: '0.82rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Briefcase size={14} color="var(--primary)" />
                        <span>{servicesCount} Services · {projectsCount} Projects</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <ImageIcon size={14} color="var(--primary)" />
                        <span>{galleryCount} Gallery Photos</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <MessageSquareQuote size={14} color="var(--primary)" />
                        <span>{reviewsCount} Testimonials</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        {site.googleMapLink ? <MapPin size={14} color="var(--success)" /> : <Phone size={14} />}
                        <span>{site.contactDetails?.phone || 'No phone added'}</span>
                      </div>
                    </div>

                    {site.isPublished && publicPath && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8,
                          padding: '10px 12px',
                          background: 'var(--surface-muted)',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        <code
                          style={{
                            fontSize: '0.82rem',
                            color: 'var(--primary)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {window.location.origin}
                          {publicPath}
                        </code>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleCopyUrl(site)}
                        >
                          {copiedId === site.id ? <Check size={14} /> : <Copy size={14} />}
                          {copiedId === site.id ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
                      <Link to={`/websites/${site.id}/edit`} className="btn btn-secondary btn-sm">
                        <Edit3 size={15} />
                        Edit Details
                      </Link>
                      <Link to={`/websites/${site.id}/templates`} className="btn btn-primary btn-sm">
                        <LayoutTemplate size={15} />
                        {site.isPublished ? 'Change Tier' : 'Select Template & Publish'}
                      </Link>
                      {site.isPublished && publicPath && (
                        <Link
                          to={publicPath}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-success btn-sm"
                        >
                          <ExternalLink size={15} />
                          View Live Site
                        </Link>
                      )}

                      <button
                        type="button"
                        className="btn btn-danger-outline btn-sm"
                        disabled={deletingId !== null}
                        aria-label={`Delete ${site.companyName}`}
                        onClick={() => handleDeleteWebsite(site)}
                        style={{ color: 'var(--danger)', borderColor: '#fecaca' }}
                      >
                        {deletingId === site.id ? (
                          <span className="spinner spinner-dark" />
                        ) : (
                          <Trash2 size={15} />
                        )}
                        {deletingId === site.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Sections: Account Details & Publishing Workflow */}
        <div className="grid-2">
          <div className="card">
            <div className="card-body">
              <h2 style={{ fontSize: '1.08rem', margin: '0 0 14px' }}>Account &amp; Session Overview</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Account Name</span>
                  <strong>{user?.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Registered Email</span>
                  <strong>{user?.email}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Session Isolation</span>
                  <span className="badge badge-success">Active (Tab-Isolated)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-body">
              <h2 style={{ fontSize: '1.08rem', margin: '0 0 14px' }}>Publishing Checklist</h2>
              <ol
                style={{
                  margin: 0,
                  paddingLeft: 18,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                }}
              >
                <li>Create a business profile with logo, services, gallery, stats &amp; map link.</li>
                <li>Select one of the 4 industry-matched template tiers (₹999 – ₹3,999).</li>
                <li>Complete checkout to generate your unique <code>/site/:slug</code> URL.</li>
                <li>Return anytime to click <strong>Edit Details</strong> and update your live site.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
