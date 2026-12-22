/**
 * Image Uploader with Live Thumbnail Preview & Cloudinary Integration (src/components/common/ImageUploader.jsx)
 * Owner: Member 1 (Platform Frontend)
 *
 * TODO: What to implement in this file:
 * 1. Support single image upload (logo, founder photo) and multi-image upload (gallery).
 * 2. Validate file type on client: allow only PNG, JPG/JPEG, WebP.
 * 3. Show instant local thumbnail preview (`URL.createObjectURL`) and upload progress state.
 * 4. Call `websiteService.uploadImage(formData)` -> `POST /api/upload` (which uploads to Cloudinary on FastAPI)
 *    and pass returned Cloudinary `secure_url`(s) up to parent form state.
 * 5. Allow removing an uploaded image cleanly.
 */
