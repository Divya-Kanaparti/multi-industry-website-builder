import React, { useState, useRef } from 'react';
import { UploadCloud, X, Loader2 } from 'lucide-react';
import { websiteService } from '../../services/websiteService';

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

function ImageUploader({
  label,
  multiple = false,
  value,
  onChange,
  hint = 'PNG, JPG, or WebP up to 5MB',
}) {
  const [uploading, setUploading] = useState(false);
  const [localPreviews, setLocalPreviews] = useState([]);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const handleFilesSelected = async (event) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (selectedFiles.length === 0) return;

    setError('');

    for (const file of selectedFiles) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError('Invalid file format. Please upload only PNG, JPG, or WebP images.');
        event.target.value = '';
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError('File is too large. Maximum size per image is 5MB.');
        event.target.value = '';
        return;
      }
    }

    const previewUrls = selectedFiles.map((f) => URL.createObjectURL(f));
    setLocalPreviews(previewUrls);
    setUploading(true);

    try {
      const formData = new FormData();
      if (multiple) {
        selectedFiles.forEach((file) => formData.append('files', file));
        const res = await websiteService.uploadImage(formData);
        const uploadedUrls = res.urls || (res.url ? [res.url] : []);
        const existing = Array.isArray(value) ? value : [];
        onChange([...existing, ...uploadedUrls]);
      } else {
        formData.append('file', selectedFiles[0]);
        const res = await websiteService.uploadImage(formData);
        const uploadedUrl = res.url || (Array.isArray(res.urls) ? res.urls[0] : '');
        onChange(uploadedUrl);
      }
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        'Image upload failed. Ensure the backend & Cloudinary are configured.';
      setError(msg);
    } finally {
      previewUrls.forEach((u) => URL.revokeObjectURL(u));
      setLocalPreviews([]);
      setUploading(false);
      event.target.value = '';
    }
  };

  const handleRemoveSingle = () => {
    onChange('');
  };

  const handleRemoveGalleryItem = (indexToRemove) => {
    if (!Array.isArray(value)) return;
    onChange(value.filter((_, idx) => idx !== indexToRemove));
  };

  const galleryList = multiple && Array.isArray(value) ? value : [];

  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}

      <div
        className="uploader-box"
        onClick={() => !uploading && inputRef.current?.click()}
        style={{ cursor: uploading ? 'wait' : 'pointer' }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple={multiple}
          onChange={handleFilesSelected}
          style={{ display: 'none' }}
        />

        {uploading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <Loader2 size={24} className="spinner" style={{ border: 'none' }} />
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Uploading image...</span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <UploadCloud size={26} color="var(--primary)" />
            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>
              {multiple ? 'Click to upload gallery photos' : 'Click to upload image'}
            </span>
            <span className="form-hint">{hint}</span>
          </div>
        )}
      </div>

      {error && <span className="form-error">{error}</span>}

      {localPreviews.length > 0 && (
        <div className="uploader-gallery-grid">
          {localPreviews.map((src, idx) => (
            <div key={idx} className="uploader-thumb-card" style={{ opacity: 0.7 }}>
              <img src={src} alt="Uploading preview" />
            </div>
          ))}
        </div>
      )}

      {!multiple && value && (
        <div className="uploader-preview-single">
          <img src={value} alt={label || 'Uploaded preview'} />
          <button
            type="button"
            className="uploader-remove-btn"
            onClick={handleRemoveSingle}
            title="Remove image"
            aria-label="Remove image"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {multiple && galleryList.length > 0 && (
        <div className="uploader-gallery-grid">
          {galleryList.map((url, idx) => (
            <div key={`${url}-${idx}`} className="uploader-thumb-card">
              <img src={url} alt={`Gallery item ${idx + 1}`} />
              <button
                type="button"
                className="uploader-remove-btn"
                onClick={() => handleRemoveGalleryItem(idx)}
                title="Remove photo"
                aria-label="Remove photo"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ImageUploader;
