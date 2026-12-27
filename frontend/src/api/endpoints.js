// // // import { apiRequest } from './client';

// // // export const authApi = {
// // //   register(payload) {
// // //     return apiRequest('/api/auth/register', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   login(payload) {
// // //     return apiRequest('/api/auth/login', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   forgotPassword(payload) {
// // //     return apiRequest('/api/auth/forgot-password', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   verifyOtp(payload) {
// // //     return apiRequest('/api/auth/verify-otp', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   resetPassword(payload) {
// // //     return apiRequest('/api/auth/reset-password', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },
// // // };

// // // export const usersApi = {
// // //   me() {
// // //     return apiRequest('/api/users/me');
// // //   },
// // // };

// // // export const templatesApi = {
// // //   list() {
// // //     return apiRequest('/api/templates');
// // //   },

// // //   getById(id) {
// // //     return apiRequest(`/api/templates/${encodeURIComponent(id)}`);
// // //   },
// // // };

// // // export const themesApi = {
// // //   getByIndustry(industry) {
// // //     return apiRequest(`/api/themes/${encodeURIComponent(industry)}`);
// // //   },
// // // };

// // // export const websiteApi = {
// // //   list() {
// // //     return apiRequest('/api/website');
// // //   },

// // //   getById(id) {
// // //     return apiRequest(`/api/website/${encodeURIComponent(id)}`);
// // //   },

// // //   create(payload) {
// // //     return apiRequest('/api/website', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   update(id, payload) {
// // //     return apiRequest(`/api/website/${encodeURIComponent(id)}`, {
// // //       method: 'PUT',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },
// // // };

// // // function readFileAsDataUrl(file) {
// // //   return new Promise((resolve, reject) => {
// // //     const reader = new FileReader();
// // //     reader.onload = () => resolve({ url: reader.result, isLocalPreview: true });
// // //     reader.onerror = () => reject(new Error('Failed to read image file.'));
// // //     reader.readAsDataURL(file);
// // //   });
// // // }

// // // export const uploadApi = {
// // //   async uploadImage(file) {
// // //     const formData = new FormData();
// // //     formData.append('file', file);
// // //     try {
// // //       const res = await apiRequest('/api/upload', {
// // //         method: 'POST',
// // //         body: formData,
// // //       });
// // //       return { url: res?.url || res?.imageUrl || res?.data?.url };
// // //     } catch (err) {
// // //       // Fall back to local browser preview only when backend server is unreachable
// // //       if (!err.status) {
// // //         return readFileAsDataUrl(file);
// // //       }
// // //       throw err;
// // //     }
// // //   },
// // // };

// // // export const ordersApi = {
// // //   checkout(payload) {
// // //     return apiRequest('/api/orders/checkout', {
// // //       method: 'POST',
// // //       body: JSON.stringify(payload),
// // //     });
// // //   },

// // //   getById(id) {
// // //     return apiRequest(`/api/orders/${encodeURIComponent(id)}`);
// // //   },
// // // };

// // // export const publicApi = {
// // //   getSiteBySlug(slug) {
// // //     return apiRequest(`/api/public/site/${encodeURIComponent(slug)}`);
// // //   },
// // // };

// // // export const healthApi = {
// // //   check() {
// // //     return apiRequest('/api/health');
// // //   },
// // // };


// // import { apiRequest } from './client';

// // // ==========================================
// // // INDUSTRY MAPPING
// // // ==========================================

// // function normalizeIndustry(industry) {
// //   const key = String(industry || '')
// //     .trim()
// //     .toLowerCase()
// //     .replace(/[\s-]+/g, '_');

// //   const mapping = {
// //     hospital: 'hospital',
// //     healthcare: 'hospital',
// //     hospital_healthcare: 'hospital',
// //     software: 'it_software',
// //     it: 'it_software',
// //     it_software: 'it_software',
// //     real_estate: 'real_estate',
// //     restaurant: 'restaurant',
// //   };

// //   return mapping[key] || key;
// // }


// // // ==========================================
// // // AUTHENTICATION
// // // ==========================================

// // function normalizeUser(user) {
// //   if (!user) return null;

// //   return {
// //     ...user,
// //     fullName: user.name,
// //     createdAt: user.created_at,
// //   };
// // }

// // function normalizeAuthResponse(data) {
// //   return {
// //     ...data,
// //     token: data.access_token,
// //     accessToken: data.access_token,
// //     user: normalizeUser(data.user),
// //   };
// // }

// // function unsupportedPasswordReset() {
// //   return Promise.reject(
// //     new Error('Password recovery is not currently supported.')
// //   );
// // }

// // export const authApi = {
// //   async register(payload) {
// //     const data = await apiRequest('/api/auth/register', {
// //       method: 'POST',
// //       auth: false,
// //       body: JSON.stringify({
// //         name: payload.name || payload.fullName,
// //         email: payload.email,
// //         password: payload.password,
// //       }),
// //     });

// //     return normalizeAuthResponse(data);
// //   },

// //   async login(payload) {
// //     const data = await apiRequest('/api/auth/login', {
// //       method: 'POST',
// //       auth: false,
// //       body: JSON.stringify({
// //         email: payload.email,
// //         password: payload.password,
// //       }),
// //     });

// //     return normalizeAuthResponse(data);
// //   },

// //   forgotPassword: unsupportedPasswordReset,
// //   verifyOtp: unsupportedPasswordReset,
// //   resetPassword: unsupportedPasswordReset,
// // };

// // export const usersApi = {
// //   async me() {
// //     const data = await apiRequest('/api/auth/me');
// //     return normalizeUser(data);
// //   },
// // };


// // // ==========================================
// // // THEME AND TEMPLATE MAPPING
// // // ==========================================

// // function normalizeTemplate(template) {
// //   return {
// //     ...template,
// //     id: template.id,
// //     tierName: template.tier_name,
// //     price: Number(template.price),
// //     includedFeatures: template.included_features || [],
// //     popular:
// //       template.tier_name?.toLowerCase() === 'professional',
// //   };
// // }

// // export const themesApi = {
// //   async getByIndustry(industry) {
// //     const data = await apiRequest(
// //       `/api/themes/${encodeURIComponent(
// //         normalizeIndustry(industry)
// //       )}`
// //     );

// //     const theme = data.industry_theme;

// //     return {
// //       ...data,

// //       industryTheme: {
// //         ...theme,
// //         industryKey: theme.industry_key,
// //         displayName: theme.display_name,
// //         primaryColor: theme.primary_color,
// //         secondaryColor: theme.secondary_color,
// //         accentColor: theme.accent_color,
// //         bannerImageUrl: theme.banner_image_url,
// //         fontStyle: theme.font_style,
// //         iconSet: theme.icon_set,
// //       },

// //       templates: (data.templates || []).map(
// //         normalizeTemplate
// //       ),
// //     };
// //   },
// // };

// // export const templatesApi = {
// //   async list(industry = 'hospital') {
// //     const data = await themesApi.getByIndustry(industry);
// //     return data.templates;
// //   },

// //   async getById(id, industry = 'hospital') {
// //     const templates = await this.list(industry);

// //     const template = templates.find(
// //       (item) =>
// //         String(item.id) === String(id) ||
// //         item.tierName.toLowerCase() ===
// //           String(id).toLowerCase()
// //     );

// //     if (!template) {
// //       throw new Error('Template not found.');
// //     }

// //     return template;
// //   },
// // };


// // // ==========================================
// // // FRONTEND TO BACKEND WEBSITE PAYLOAD
// // // ==========================================

// // function toWebsitePayload(payload) {
// //   const contact = payload.contactDetails;

// //   const allowedSocialLinks = [
// //     'facebook',
// //     'instagram',
// //     'linkedin',
// //     'twitter',
// //     'website',
// //   ];

// //   const socialLinks = Object.fromEntries(
// //     Object.entries(contact?.socialLinks || {}).filter(
// //       ([key, value]) =>
// //         allowedSocialLinks.includes(key) &&
// //         typeof value === 'string' &&
// //         value.trim()
// //     )
// //   );

// //   return {
// //     company_name: payload.companyName,
// //     tagline: payload.tagline,

// //     industry:
// //       payload.industry === undefined
// //         ? undefined
// //         : normalizeIndustry(payload.industry),

// //     about_company: payload.aboutCompany,

// //     logo_url:
// //       payload.logoUrl === undefined
// //         ? undefined
// //         : payload.logoUrl || null,

// //     founder_photo_url:
// //       payload.founderPhotoUrl === undefined
// //         ? undefined
// //         : payload.founderPhotoUrl || null,

// //     about_founder:
// //       payload.aboutFounder === undefined
// //         ? undefined
// //         : payload.aboutFounder || null,

// //     total_projects:
// //       payload.totalProjects === undefined
// //         ? undefined
// //         : Number(payload.totalProjects || 0),

// //     total_clients:
// //       payload.totalClients === undefined
// //         ? undefined
// //         : Number(payload.totalClients || 0),

// //     google_map_link:
// //       payload.googleMapLink === undefined
// //         ? undefined
// //         : payload.googleMapLink || null,

// //     contact_details: contact
// //       ? {
// //           phone: contact.phone,
// //           email: contact.email,
// //           address: contact.address,
// //           social_links: socialLinks,
// //         }
// //       : undefined,

// //     services: payload.services
// //       ?.filter(
// //         (item) => item.title?.trim() ||
// //           item.description?.trim()
// //       )
// //       .map((item) => ({
// //         title: item.title,
// //         description: item.description,
// //       })),

// //     portfolio: payload.portfolio
// //       ?.filter(
// //         (item) =>
// //           item.title?.trim() ||
// //           item.description?.trim() ||
// //           item.imageUrl ||
// //           item.projectLink
// //       )
// //       .map((item) => ({
// //         title: item.title,
// //         description: item.description || null,
// //         image_url: item.imageUrl || null,
// //         project_link:
// //           item.projectLink || item.project_link || null,
// //       })),

// //     gallery_images: payload.galleryUrls?.map((url) => ({
// //       image_url: url,
// //       caption:
// //         payload.gallery_images?.find(
// //           (image) => image.image_url === url
// //         )?.caption || null,
// //     })),

// //     reviews: (payload.testimonials || payload.reviews)
// //       ?.filter(
// //         (item) =>
// //           item.name ||
// //           item.client_name ||
// //           item.quote ||
// //           item.comment ||
// //           item.role
// //       )
// //       .map((item) => ({
// //         client_name:
// //           item.name || item.client_name || '',
// //         role_or_company:
// //           item.role || item.role_or_company || null,
// //         rating: Number(item.rating ?? 5),
// //         comment: item.quote || item.comment || '',
// //       })),
// //   };
// // }


// // // ==========================================
// // // BACKEND TO FRONTEND WEBSITE RESPONSE
// // // ==========================================

// // function normalizeWebsite(data) {
// //   const contact = data.contact_details || {};

// //   return {
// //     ...data,

// //     id: data.id,
// //     userId: data.user_id,
// //     companyName: data.company_name,
// //     industry: data.industry,
// //     tagline: data.tagline,

// //     aboutCompany: data.about_company || '',
// //     logoUrl: data.logo_url || '',
// //     founderPhotoUrl: data.founder_photo_url || '',
// //     aboutFounder: data.about_founder || '',

// //     totalProjects: data.total_projects ?? 0,
// //     totalClients: data.total_clients ?? 0,
// //     googleMapLink: data.google_map_link || '',

// //     contactDetails: {
// //       phone: contact.phone || '',
// //       email: contact.email || '',
// //       address: contact.address || '',
// //       socialLinks: contact.social_links || {},
// //     },

// //     services: data.services || [],

// //     portfolio: (data.portfolio || []).map((item) => ({
// //       ...item,
// //       title: item.title,
// //       description: item.description || '',
// //       imageUrl: item.image_url || '',
// //       projectLink: item.project_link || '',
// //     })),

// //     galleryUrls: (data.gallery_images || []).map(
// //       (item) => item.image_url
// //     ),

// //     testimonials: (data.reviews || []).map((item) => ({
// //       name: item.client_name,
// //       role: item.role_or_company || '',
// //       rating: item.rating,
// //       quote: item.comment,
// //     })),

// //     slug: data.slug,
// //   };
// // }


// // // ==========================================
// // // WEBSITE MANAGEMENT
// // // ==========================================

// // export const websiteApi = {
// //   async list() {
// //     const data = await apiRequest('/api/website/my');

// //     return data.map(normalizeWebsite);
// //   },

// //   async getById(id) {
// //     const websites = await this.list();

// //     const website = websites.find(
// //       (item) => String(item.id) === String(id)
// //     );

// //     if (!website) {
// //       throw new Error('Website not found.');
// //     }

// //     return website;
// //   },

// //   async create(payload) {
// //     const data = await apiRequest('/api/website', {
// //       method: 'POST',
// //       body: JSON.stringify(toWebsitePayload(payload)),
// //     });

// //     return normalizeWebsite(data);
// //   },

// //   async update(id, payload) {
// //     const data = await apiRequest(
// //       `/api/website/${encodeURIComponent(id)}`,
// //       {
// //         method: 'PUT',
// //         body: JSON.stringify(toWebsitePayload(payload)),
// //       }
// //     );

// //     return normalizeWebsite(data);
// //   },

// //   async delete(id) {
// //     return apiRequest(
// //       `/api/website/${encodeURIComponent(id)}`,
// //       {
// //         method: 'DELETE',
// //       }
// //     );
// //   },
// // };


// // // ==========================================
// // // CLOUDINARY IMAGE UPLOAD
// // // ==========================================

// // export const uploadApi = {
// //   async uploadImage(file) {
// //     const formData = new FormData();

// //     formData.append('file', file);

// //     return apiRequest('/api/upload', {
// //       method: 'POST',
// //       body: formData,
// //     });
// //   },

// //   async uploadGallery(files) {
// //     const imageFiles = Array.from(files);

// //     if (!imageFiles.length) {
// //       throw new Error('Select at least one image.');
// //     }

// //     if (imageFiles.length > 10) {
// //       throw new Error(
// //         'Maximum 10 images allowed per upload.'
// //       );
// //     }

// //     const formData = new FormData();

// //     imageFiles.forEach((file) => {
// //       formData.append('files', file);
// //     });

// //     return apiRequest('/api/upload/gallery', {
// //       method: 'POST',
// //       body: formData,
// //     });
// //   },
// // };


// // // ==========================================
// // // ORDER AND PAYMENT MANAGEMENT
// // // ==========================================

// // function normalizeOrder(order) {
// //   return {
// //     ...order,
// //     websiteId: order.website_id,
// //     templateId: order.template_id,
// //     paymentStatus: order.payment_status,
// //     transactionRef: order.transaction_ref,
// //     amount: Number(order.amount),
// //     createdAt: order.created_at,
// //   };
// // }

// // export const ordersApi = {
// //   async checkout(payload) {
// //     const websiteId = Number(payload.websiteId);

// //     if (!Number.isInteger(websiteId) || websiteId < 1) {
// //       throw new Error('Invalid website ID.');
// //     }

// //     const website = await websiteApi.getById(websiteId);

// //     const template = await templatesApi.getById(
// //       payload.templateId,
// //       website.industry
// //     );

// //     const data = await apiRequest('/api/orders/checkout', {
// //       method: 'POST',
// //       body: JSON.stringify({
// //         website_id: websiteId,
// //         template_id: template.id,
// //         payment_method: 'mock_sandbox',
// //       }),
// //     });

// //     return {
// //       ...data,
// //       order: normalizeOrder(data.order),
// //       website: normalizeWebsite(data.website),
// //       liveUrl: data.live_url,
// //       transactionRef: data.order.transaction_ref,
// //     };
// //   },

// //   async list() {
// //     const data = await apiRequest('/api/orders/my');

// //     return data.map(normalizeOrder);
// //   },

// //   async getById(id) {
// //     const orders = await this.list();

// //     const order = orders.find(
// //       (item) => String(item.id) === String(id)
// //     );

// //     if (!order) {
// //       throw new Error('Order not found.');
// //     }

// //     return order;
// //   },
// // };


// // // ==========================================
// // // PUBLIC WEBSITE
// // // ==========================================

// // export const publicApi = {
// //   async getSiteBySlug(slug) {
// //     return apiRequest(
// //       `/api/public/site/${encodeURIComponent(slug)}`,
// //       {
// //         auth: false,
// //       }
// //     );
// //   },
// // };


// // // ==========================================
// // // BACKEND HEALTH CHECK
// // // ==========================================

// // export const healthApi = {
// //   check() {
// //     return apiRequest('/api/health', {
// //       auth: false,
// //     });
// //   },
// // };

// import { apiRequest } from './client';

// // ==========================================
// // INDUSTRY MAPPING
// // ==========================================

// function normalizeIndustry(industry) {
//   const key = String(industry || '')
//     .trim()
//     .toLowerCase()
//     .replace(/[\s-]+/g, '_');

//   const mapping = {
//     hospital: 'hospital',
//     healthcare: 'hospital',
//     hospital_healthcare: 'hospital',
//     software: 'it_software',
//     it: 'it_software',
//     it_software: 'it_software',
//     real_estate: 'real_estate',
//     restaurant: 'restaurant',
//   };

//   return mapping[key] || key;
// }


// // ==========================================
// // AUTHENTICATION
// // ==========================================

// function normalizeUser(user) {
//   if (!user) return null;

//   return {
//     ...user,
//     fullName: user.name,
//     createdAt: user.created_at,
//   };
// }

// function normalizeAuthResponse(data) {
//   return {
//     ...data,
//     token: data.access_token,
//     accessToken: data.access_token,
//     user: normalizeUser(data.user),
//   };
// }

// export const authApi = {
//   async register(payload) {
//     const data = await apiRequest('/api/auth/register', {
//       method: 'POST',
//       auth: false,
//       body: JSON.stringify({
//         name: payload.name || payload.fullName,
//         email: payload.email,
//         password: payload.password,
//       }),
//     });

//     return normalizeAuthResponse(data);
//   },

//   async login(payload) {
//     const data = await apiRequest('/api/auth/login', {
//       method: 'POST',
//       auth: false,
//       body: JSON.stringify({
//         email: payload.email,
//         password: payload.password,
//       }),
//     });

//     return normalizeAuthResponse(data);
//   },

//   // Send password reset OTP
//   async forgotPassword(payload) {
//     return apiRequest('/api/auth/forgot-password', {
//       method: 'POST',
//       auth: false,
//       body: JSON.stringify({
//         email: payload.email,
//       }),
//     });
//   },

//   // Verify password reset OTP
//   async verifyOtp(payload) {
//     return apiRequest('/api/auth/verify-otp', {
//       method: 'POST',
//       auth: false,
//       body: JSON.stringify({
//         email: payload.email,
//         otp: payload.otp,
//       }),
//     });
//   },

//   // Reset password
//   async resetPassword(payload) {
//     return apiRequest('/api/auth/reset-password', {
//       method: 'POST',
//       auth: false,
//       body: JSON.stringify({
//         email: payload.email,
//         reset_token: payload.reset_token,
//         new_password: payload.new_password,
//       }),
//     });
//   },
// };

// export const usersApi = {
//   async me() {
//     const data = await apiRequest('/api/auth/me');
//     return normalizeUser(data);
//   },
// };


// // ==========================================
// // THEME AND TEMPLATE MAPPING
// // ==========================================

// function normalizeTemplate(template) {
//   return {
//     ...template,
//     id: template.id,
//     tierName: template.tier_name,
//     price: Number(template.price),
//     includedFeatures: template.included_features || [],
//     popular:
//       template.tier_name?.toLowerCase() === 'professional',
//   };
// }

// export const themesApi = {
//   async getByIndustry(industry) {
//     const data = await apiRequest(
//       `/api/themes/${encodeURIComponent(
//         normalizeIndustry(industry)
//       )}`
//     );

//     const theme = data.industry_theme;

//     return {
//       ...data,

//       industryTheme: {
//         ...theme,
//         industryKey: theme.industry_key,
//         displayName: theme.display_name,
//         primaryColor: theme.primary_color,
//         secondaryColor: theme.secondary_color,
//         accentColor: theme.accent_color,
//         bannerImageUrl: theme.banner_image_url,
//         fontStyle: theme.font_style,
//         iconSet: theme.icon_set,
//       },

//       templates: (data.templates || []).map(
//         normalizeTemplate
//       ),
//     };
//   },
// };

// export const templatesApi = {
//   async list(industry = 'hospital') {
//     const data = await themesApi.getByIndustry(industry);
//     return data.templates;
//   },

//   async getById(id, industry = 'hospital') {
//     const templates = await this.list(industry);

//     const template = templates.find(
//       (item) =>
//         String(item.id) === String(id) ||
//         item.tierName.toLowerCase() ===
//           String(id).toLowerCase()
//     );

//     if (!template) {
//       throw new Error('Template not found.');
//     }

//     return template;
//   },
// };


// // ==========================================
// // FRONTEND TO BACKEND WEBSITE PAYLOAD
// // ==========================================

// function toWebsitePayload(payload) {
//   const contact = payload.contactDetails;

//   const allowedSocialLinks = [
//     'facebook',
//     'instagram',
//     'linkedin',
//     'twitter',
//     'website',
//   ];

//   const socialLinks = Object.fromEntries(
//     Object.entries(contact?.socialLinks || {}).filter(
//       ([key, value]) =>
//         allowedSocialLinks.includes(key) &&
//         typeof value === 'string' &&
//         value.trim()
//     )
//   );

//   return {
//     company_name: payload.companyName,
//     tagline: payload.tagline,

//     industry:
//       payload.industry === undefined
//         ? undefined
//         : normalizeIndustry(payload.industry),

//     about_company: payload.aboutCompany,

//     logo_url:
//       payload.logoUrl === undefined
//         ? undefined
//         : payload.logoUrl || null,

//     founder_photo_url:
//       payload.founderPhotoUrl === undefined
//         ? undefined
//         : payload.founderPhotoUrl || null,

//     about_founder:
//       payload.aboutFounder === undefined
//         ? undefined
//         : payload.aboutFounder || null,

//     total_projects:
//       payload.totalProjects === undefined
//         ? undefined
//         : Number(payload.totalProjects || 0),

//     total_clients:
//       payload.totalClients === undefined
//         ? undefined
//         : Number(payload.totalClients || 0),

//     google_map_link:
//       payload.googleMapLink === undefined
//         ? undefined
//         : payload.googleMapLink || null,

//     contact_details: contact
//       ? {
//           phone: contact.phone,
//           email: contact.email,
//           address: contact.address,
//           social_links: socialLinks,
//         }
//       : undefined,

//     services: payload.services
//       ?.filter(
//         (item) =>
//           item.title?.trim() ||
//           item.description?.trim()
//       )
//       .map((item) => ({
//         title: item.title,
//         description: item.description,
//       })),

//     portfolio: payload.portfolio
//       ?.filter(
//         (item) =>
//           item.title?.trim() ||
//           item.description?.trim() ||
//           item.imageUrl ||
//           item.projectLink
//       )
//       .map((item) => ({
//         title: item.title,
//         description: item.description || null,
//         image_url: item.imageUrl || null,
//         project_link:
//           item.projectLink || item.project_link || null,
//       })),

//     gallery_images: payload.galleryUrls?.map((url) => ({
//       image_url: url,
//       caption:
//         payload.gallery_images?.find(
//           (image) => image.image_url === url
//         )?.caption || null,
//     })),

//     reviews: (payload.testimonials || payload.reviews)
//       ?.filter(
//         (item) =>
//           item.name ||
//           item.client_name ||
//           item.quote ||
//           item.comment ||
//           item.role
//       )
//       .map((item) => ({
//         client_name:
//           item.name || item.client_name || '',
//         role_or_company:
//           item.role || item.role_or_company || null,
//         rating: Number(item.rating ?? 5),
//         comment: item.quote || item.comment || '',
//       })),
//   };
// }


// // ==========================================
// // BACKEND TO FRONTEND WEBSITE RESPONSE
// // ==========================================

// function normalizeWebsite(data) {
//   const contact = data.contact_details || {};

//   return {
//     ...data,

//     id: data.id,
//     userId: data.user_id,
//     companyName: data.company_name,
//     industry: data.industry,
//     tagline: data.tagline,

//     aboutCompany: data.about_company || '',
//     logoUrl: data.logo_url || '',
//     founderPhotoUrl: data.founder_photo_url || '',
//     aboutFounder: data.about_founder || '',

//     totalProjects: data.total_projects ?? 0,
//     totalClients: data.total_clients ?? 0,
//     googleMapLink: data.google_map_link || '',

//     contactDetails: {
//       phone: contact.phone || '',
//       email: contact.email || '',
//       address: contact.address || '',
//       socialLinks: contact.social_links || {},
//     },

//     services: data.services || [],

//     portfolio: (data.portfolio || []).map((item) => ({
//       ...item,
//       title: item.title,
//       description: item.description || '',
//       imageUrl: item.image_url || '',
//       projectLink: item.project_link || '',
//     })),

//     galleryUrls: (data.gallery_images || []).map(
//       (item) => item.image_url
//     ),

//     testimonials: (data.reviews || []).map((item) => ({
//       name: item.client_name,
//       role: item.role_or_company || '',
//       rating: item.rating,
//       quote: item.comment,
//     })),

//     slug: data.slug,
//   };
// }


// // ==========================================
// // WEBSITE MANAGEMENT
// // ==========================================

// export const websiteApi = {
//   async list() {
//     const data = await apiRequest('/api/website/my');

//     return data.map(normalizeWebsite);
//   },

//   async getById(id) {
//     const websites = await this.list();

//     const website = websites.find(
//       (item) => String(item.id) === String(id)
//     );

//     if (!website) {
//       throw new Error('Website not found.');
//     }

//     return website;
//   },

//   async create(payload) {
//     const data = await apiRequest('/api/website', {
//       method: 'POST',
//       body: JSON.stringify(toWebsitePayload(payload)),
//     });

//     return normalizeWebsite(data);
//   },

//   async update(id, payload) {
//     const data = await apiRequest(
//       `/api/website/${encodeURIComponent(id)}`,
//       {
//         method: 'PUT',
//         body: JSON.stringify(toWebsitePayload(payload)),
//       }
//     );

//     return normalizeWebsite(data);
//   },

//   async delete(id) {
//     return apiRequest(
//       `/api/website/${encodeURIComponent(id)}`,
//       {
//         method: 'DELETE',
//       }
//     );
//   },
// };


// // ==========================================
// // CLOUDINARY IMAGE UPLOAD
// // ==========================================

// export const uploadApi = {
//   async uploadImage(file) {
//     const formData = new FormData();

//     formData.append('file', file);

//     return apiRequest('/api/upload', {
//       method: 'POST',
//       body: formData,
//     });
//   },

//   async uploadGallery(files) {
//     const imageFiles = Array.from(files);

//     if (!imageFiles.length) {
//       throw new Error('Select at least one image.');
//     }

//     if (imageFiles.length > 10) {
//       throw new Error(
//         'Maximum 10 images allowed per upload.'
//       );
//     }

//     const formData = new FormData();

//     imageFiles.forEach((file) => {
//       formData.append('files', file);
//     });

//     return apiRequest('/api/upload/gallery', {
//       method: 'POST',
//       body: formData,
//     });
//   },
// };


// // ==========================================
// // ORDER AND PAYMENT MANAGEMENT
// // ==========================================

// function normalizeOrder(order) {
//   return {
//     ...order,
//     websiteId: order.website_id,
//     templateId: order.template_id,
//     paymentStatus: order.payment_status,
//     transactionRef: order.transaction_ref,
//     amount: Number(order.amount),
//     createdAt: order.created_at,
//   };
// }

// export const ordersApi = {
//   async checkout(payload) {
//     const websiteId = Number(payload.websiteId);

//     if (!Number.isInteger(websiteId) || websiteId < 1) {
//       throw new Error('Invalid website ID.');
//     }

//     const website = await websiteApi.getById(websiteId);

//     const template = await templatesApi.getById(
//       payload.templateId,
//       website.industry
//     );

//     const data = await apiRequest('/api/orders/checkout', {
//       method: 'POST',
//       body: JSON.stringify({
//         website_id: websiteId,
//         template_id: template.id,
//         payment_method: 'mock_sandbox',
//       }),
//     });

//     return {
//       ...data,
//       order: normalizeOrder(data.order),
//       website: normalizeWebsite(data.website),
//       liveUrl: data.live_url,
//       transactionRef: data.order.transaction_ref,
//     };
//   },

//   async list() {
//     const data = await apiRequest('/api/orders/my');
//     return data.map(normalizeOrder);
//   },

//   async getById(id) {
//     const orders = await this.list();

//     const order = orders.find(
//       (item) => String(item.id) === String(id)
//     );

//     if (!order) {
//       throw new Error('Order not found.');
//     }

//     return order;
//   },
// };


// // ==========================================
// // PUBLIC WEBSITE
// // ==========================================

// export const publicApi = {
//   async getSiteBySlug(slug) {
//     return apiRequest(
//       `/api/public/site/${encodeURIComponent(slug)}`,
//       {
//         auth: false,
//       }
//     );
//   },
// };


// // ==========================================
// // BACKEND HEALTH CHECK
// // ==========================================

// export const healthApi = {
//   check() {
//     return apiRequest('/api/health', {
//       auth: false,
//     });
//   },
// };


import { apiRequest } from './client';


// ==========================================
// INDUSTRY MAPPING
// ==========================================

function normalizeIndustry(industry) {
  const key = String(industry || '')
    .trim()
    .toLowerCase()
    .replace(/[\s-]+/g, '_');

  const mapping = {
    hospital: 'hospital',
    healthcare: 'hospital',
    hospital_healthcare: 'hospital',
    software: 'it_software',
    it: 'it_software',
    it_software: 'it_software',
    real_estate: 'real_estate',
    restaurant: 'restaurant',
  };

  return mapping[key] || key;
}


// ==========================================
// AUTHENTICATION AND USER MAPPING
// ==========================================

function normalizeUser(user) {
  if (!user) return null;

  return {
    ...user,
    fullName: user.name,
    createdAt: user.created_at,
  };
}


function normalizeAuthResponse(data) {
  return {
    ...data,
    token: data.access_token,
    accessToken: data.access_token,
    user: normalizeUser(data.user),
  };
}


export const authApi = {

  // Regular registration
  async register(payload) {
    const data = await apiRequest('/api/auth/register', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        name: payload.name || payload.fullName,
        email: payload.email,
        password: payload.password,
      }),
    });

    return normalizeAuthResponse(data);
  },

  // Regular login
  async login(payload) {
    const data = await apiRequest('/api/auth/login', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
      }),
    });

    return normalizeAuthResponse(data);
  },

  // Google authentication
  async googleLogin(payload) {
    const data = await apiRequest('/api/auth/google', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        credential: payload.credential,
        ...(payload.password
          ? { password: payload.password }
          : {}),
      }),
    });

    return normalizeAuthResponse(data);
  },

  // Send password reset OTP
  async forgotPassword(payload) {
    return apiRequest('/api/auth/forgot-password', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        email: payload.email,
      }),
    });
  },

  // Verify password reset OTP
  async verifyOtp(payload) {
    return apiRequest('/api/auth/verify-otp', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        email: payload.email,
        otp: payload.otp,
      }),
    });
  },

  // Reset password
  async resetPassword(payload) {
    return apiRequest('/api/auth/reset-password', {
      method: 'POST',
      auth: false,
      body: JSON.stringify({
        email: payload.email,
        reset_token: payload.reset_token,
        new_password: payload.new_password,
      }),
    });
  },
};


export const usersApi = {
  async me() {
    const data = await apiRequest('/api/auth/me');

    return normalizeUser(data);
  },
};


// ==========================================
// THEME AND TEMPLATE MAPPING
// ==========================================

function normalizeTemplate(template) {
  return {
    ...template,

    id: template.id,

    tierName: template.tier_name,

    price: Number(template.price),

    includedFeatures: template.included_features || [],

    popular:
      template.tier_name?.toLowerCase() === 'professional',
  };
}


export const themesApi = {
  async getByIndustry(industry) {
    const data = await apiRequest(
      `/api/themes/${encodeURIComponent(
        normalizeIndustry(industry)
      )}`
    );

    const theme = data.industry_theme;

    return {
      ...data,

      industryTheme: {
        ...theme,

        industryKey: theme.industry_key,

        displayName: theme.display_name,

        primaryColor: theme.primary_color,

        secondaryColor: theme.secondary_color,

        accentColor: theme.accent_color,

        bannerImageUrl: theme.banner_image_url,

        fontStyle: theme.font_style,

        iconSet: theme.icon_set,
      },

      templates: (data.templates || []).map(
        normalizeTemplate
      ),
    };
  },
};


export const templatesApi = {
  async list(industry = 'hospital') {
    const data = await themesApi.getByIndustry(industry);

    return data.templates;
  },

  async getById(id, industry = 'hospital') {
    const templates = await this.list(industry);

    const template = templates.find(
      (item) =>
        String(item.id) === String(id) ||
        item.tierName.toLowerCase() ===
          String(id).toLowerCase()
    );

    if (!template) {
      throw new Error('Template not found.');
    }

    return template;
  },
};


// ==========================================
// WEBSITE REQUEST MAPPING
// ==========================================

function toWebsitePayload(payload) {
  const contact = payload.contactDetails;

  const allowedSocialLinks = [
    'facebook',
    'instagram',
    'linkedin',
    'twitter',
    'website',
  ];

  const socialLinks = Object.fromEntries(
    Object.entries(contact?.socialLinks || {}).filter(
      ([key, value]) =>
        allowedSocialLinks.includes(key) &&
        typeof value === 'string' &&
        value.trim()
    )
  );

  return {
    company_name: payload.companyName,

    tagline: payload.tagline,

    industry:
      payload.industry === undefined
        ? undefined
        : normalizeIndustry(payload.industry),

    about_company: payload.aboutCompany,

    logo_url:
      payload.logoUrl === undefined
        ? undefined
        : payload.logoUrl || null,

    founder_photo_url:
      payload.founderPhotoUrl === undefined
        ? undefined
        : payload.founderPhotoUrl || null,

    about_founder:
      payload.aboutFounder === undefined
        ? undefined
        : payload.aboutFounder || null,

    total_projects:
      payload.totalProjects === undefined
        ? undefined
        : Number(payload.totalProjects || 0),

    total_clients:
      payload.totalClients === undefined
        ? undefined
        : Number(payload.totalClients || 0),

    google_map_link:
      payload.googleMapLink === undefined
        ? undefined
        : payload.googleMapLink || null,

    contact_details: contact
      ? {
          phone: contact.phone,
          email: contact.email,
          address: contact.address,
          social_links: socialLinks,
        }
      : undefined,

    services: payload.services
      ?.filter(
        (item) =>
          item.title?.trim() ||
          item.description?.trim()
      )
      .map((item) => ({
        title: item.title,
        description: item.description,
      })),

    portfolio: payload.portfolio
      ?.filter(
        (item) =>
          item.title?.trim() ||
          item.description?.trim() ||
          item.imageUrl ||
          item.projectLink
      )
      .map((item) => ({
        title: item.title,

        description: item.description || null,

        image_url: item.imageUrl || null,

        project_link:
          item.projectLink ||
          item.project_link ||
          null,
      })),

    gallery_images: payload.galleryUrls?.map((url) => ({
      image_url: url,

      caption:
        payload.gallery_images?.find(
          (image) => image.image_url === url
        )?.caption || null,
    })),

    reviews: (payload.testimonials || payload.reviews)
      ?.filter(
        (item) =>
          item.name ||
          item.client_name ||
          item.quote ||
          item.comment ||
          item.role
      )
      .map((item) => ({
        client_name:
          item.name ||
          item.client_name ||
          '',

        role_or_company:
          item.role ||
          item.role_or_company ||
          null,

        rating: Number(item.rating ?? 5),

        comment:
          item.quote ||
          item.comment ||
          '',
      })),
  };
}


// ==========================================
// WEBSITE RESPONSE MAPPING
// ==========================================

function normalizeWebsite(data) {
  const contact = data.contact_details || {};

  return {
    ...data,

    id: data.id,

    userId: data.user_id,

    companyName: data.company_name,

    industry: data.industry,

    tagline: data.tagline,

    aboutCompany: data.about_company || '',

    logoUrl: data.logo_url || '',

    founderPhotoUrl: data.founder_photo_url || '',

    aboutFounder: data.about_founder || '',

    totalProjects: data.total_projects ?? 0,

    totalClients: data.total_clients ?? 0,

    googleMapLink: data.google_map_link || '',

    contactDetails: {
      phone: contact.phone || '',

      email: contact.email || '',

      address: contact.address || '',

      socialLinks: contact.social_links || {},
    },

    services: data.services || [],

    portfolio: (data.portfolio || []).map((item) => ({
      ...item,

      title: item.title,

      description: item.description || '',

      imageUrl: item.image_url || '',

      projectLink: item.project_link || '',
    })),

    galleryUrls: (data.gallery_images || []).map(
      (item) => item.image_url
    ),

    testimonials: (data.reviews || []).map((item) => ({
      name: item.client_name,

      role: item.role_or_company || '',

      rating: item.rating,

      quote: item.comment,
    })),

    slug: data.slug,
  };
}


// ==========================================
// WEBSITE CRUD APIs
// ==========================================

export const websiteApi = {

  // Fetch current user's websites
  async list() {
    const data = await apiRequest('/api/website/my');

    return data.map(normalizeWebsite);
  },

  // Fetch a specific website
  async getById(id) {
    const websites = await this.list();

    const website = websites.find(
      (item) => String(item.id) === String(id)
    );

    if (!website) {
      throw new Error('Website not found.');
    }

    return website;
  },

  // Create website
  async create(payload) {
    const data = await apiRequest('/api/website', {
      method: 'POST',

      body: JSON.stringify(
        toWebsitePayload(payload)
      ),
    });

    return normalizeWebsite(data);
  },

  // Update website
  async update(id, payload) {
    const data = await apiRequest(
      `/api/website/${encodeURIComponent(id)}`,
      {
        method: 'PUT',

        body: JSON.stringify(
          toWebsitePayload(payload)
        ),
      }
    );

    return normalizeWebsite(data);
  },

  // Delete website
  async delete(id) {
    return apiRequest(
      `/api/website/${encodeURIComponent(id)}`,
      {
        method: 'DELETE',
      }
    );
  },
};


// ==========================================
// CLOUDINARY IMAGE UPLOAD APIs
// ==========================================

export const uploadApi = {

  // Upload single image
  async uploadImage(file) {
    const formData = new FormData();

    formData.append('file', file);

    return apiRequest('/api/upload', {
      method: 'POST',
      body: formData,
    });
  },

  // Upload multiple gallery images
  async uploadGallery(files) {
    const imageFiles = Array.from(files);

    if (!imageFiles.length) {
      throw new Error('Select at least one image.');
    }

    if (imageFiles.length > 10) {
      throw new Error(
        'Maximum 10 images allowed per upload.'
      );
    }

    const formData = new FormData();

    imageFiles.forEach((file) => {
      formData.append('files', file);
    });

    return apiRequest('/api/upload/gallery', {
      method: 'POST',
      body: formData,
    });
  },
};


// ==========================================
// ORDER AND PAYMENT MAPPING
// ==========================================

function normalizeOrder(order) {
  return {
    ...order,

    websiteId: order.website_id,

    templateId: order.template_id,

    paymentStatus: order.payment_status,

    transactionRef: order.transaction_ref,

    amount: Number(order.amount),

    createdAt: order.created_at,
  };
}


// ==========================================
// ORDER AND CHECKOUT APIs
// ==========================================

export const ordersApi = {

  // Mock payment checkout
  async checkout(payload) {
    const websiteId = Number(payload.websiteId);

    if (!Number.isInteger(websiteId) || websiteId < 1) {
      throw new Error('Invalid website ID.');
    }

    const website = await websiteApi.getById(websiteId);

    const template = await templatesApi.getById(
      payload.templateId,
      website.industry
    );

    const data = await apiRequest('/api/orders/checkout', {
      method: 'POST',

      body: JSON.stringify({
        website_id: websiteId,

        template_id: template.id,

        payment_method: 'mock_sandbox',
      }),
    });

    return {
      ...data,

      order: normalizeOrder(data.order),

      website: normalizeWebsite(data.website),

      liveUrl: data.live_url,

      transactionRef: data.order.transaction_ref,
    };
  },

  // Fetch user's payment history
  async list() {
    const data = await apiRequest('/api/orders/my');

    return data.map(normalizeOrder);
  },

  // Fetch individual order
  async getById(id) {
    const orders = await this.list();

    const order = orders.find(
      (item) => String(item.id) === String(id)
    );

    if (!order) {
      throw new Error('Order not found.');
    }

    return order;
  },
};


// ==========================================
// PUBLIC WEBSITE API
// ==========================================

export const publicApi = {
  async getSiteBySlug(slug) {
    return apiRequest(
      `/api/public/site/${encodeURIComponent(slug)}`,
      {
        auth: false,
      }
    );
  },
};


// ==========================================
// BACKEND HEALTH CHECK
// ==========================================

export const healthApi = {
  check() {
    return apiRequest('/api/health', {
      auth: false,
    });
  },
};