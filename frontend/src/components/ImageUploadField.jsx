// import { useState, useRef } from 'react';
// import { Upload, X, Image as ImageIcon } from 'lucide-react';
// import { uploadApi } from '../api/endpoints';

// const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
// const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

// export default function ImageUploadField({
//   label,
//   value,
//   onChange,
//   hint = 'PNG, JPG, or WebP (max 5 MB)',
//   error,
//   required = false,
//   aspect = 'square',
// }) {
//   const inputRef = useRef(null);
//   const [uploading, setUploading] = useState(false);
//   const [localError, setLocalError] = useState('');

//   const handleFileChange = async (e) => {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setLocalError('');

//     if (!ALLOWED_TYPES.includes(file.type)) {
//       setLocalError('Please select a PNG, JPG, or WebP image.');
//       e.target.value = '';
//       return;
//     }

//     if (file.size > MAX_SIZE_BYTES) {
//       setLocalError('Image must be 5 MB or smaller.');
//       e.target.value = '';
//       return;
//     }

//     setUploading(true);
//     try {
//       const res = await uploadApi.uploadImage(file);
//       onChange(res.url);
//     } catch (err) {
//       setLocalError(err.message || 'Image upload failed.');
//     } finally {
//       setUploading(false);
//       e.target.value = '';
//     }
//   };

//   const displayError = localError || error;

//   return (
//     <div className="form-group">
//       {label && (
//         <label className="form-label">
//           {label}
//           {required && <span className="req">*</span>}
//         </label>
//       )}

//       <div
//         style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 16,
//           padding: 14,
//           border: `1px dashed ${displayError ? 'var(--danger)' : 'var(--border-strong)'}`,
//           borderRadius: 'var(--radius-sm)',
//           background: 'var(--surface-muted)',
//         }}
//       >
//         {value ? (
//           <div style={{ position: 'relative', flexShrink: 0 }}>
//             <img
//               src={value}
//               alt={label || 'Uploaded preview'}
//               style={{
//                 width: aspect === 'wide' ? 120 : 76,
//                 height: 76,
//                 objectFit: 'cover',
//                 borderRadius: 8,
//                 border: '1px solid var(--border)',
//                 background: '#fff',
//               }}
//             />
//             <button
//               type="button"
//               aria-label="Remove image"
//               onClick={() => onChange('')}
//               style={{
//                 position: 'absolute',
//                 top: -8,
//                 right: -8,
//                 width: 22,
//                 height: 22,
//                 borderRadius: '50%',
//                 border: 'none',
//                 background: 'var(--danger)',
//                 color: '#fff',
//                 display: 'grid',
//                 placeItems: 'center',
//                 cursor: 'pointer',
//               }}
//             >
//               <X size={13} />
//             </button>
//           </div>
//         ) : (
//           <div
//             style={{
//               width: 76,
//               height: 76,
//               borderRadius: 8,
//               background: '#fff',
//               border: '1px solid var(--border)',
//               display: 'grid',
//               placeItems: 'center',
//               color: 'var(--text-subtle)',
//               flexShrink: 0,
//             }}
//           >
//             <ImageIcon size={24} />
//           </div>
//         )}

//         <div style={{ flex: 1 }}>
//           <input
//             ref={inputRef}
//             type="file"
//             accept="image/png,image/jpeg,image/webp"
//             onChange={handleFileChange}
//             style={{ display: 'none' }}
//           />
//           <button
//             type="button"
//             className="btn btn-secondary btn-sm"
//             disabled={uploading}
//             onClick={() => inputRef.current?.click()}
//           >
//             {uploading ? <span className="spinner spinner-dark" /> : <Upload size={14} />}
//             {uploading ? 'Uploading...' : value ? 'Replace Image' : 'Upload Image'}
//           </button>
//           <div className="form-hint" style={{ marginTop: 6 }}>
//             {hint}
//           </div>
//         </div>
//       </div>

//       {displayError && <span className="form-error">{displayError}</span>}
//     </div>
//   );
// }

import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { uploadApi } from '../api/endpoints';

const ALLOWED_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
];

const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export default function ImageUploadField({
  label,
  value,
  onChange,
  hint = 'PNG, JPG, or WebP (max 5 MB)',
  error,
  required = false,
  aspect = 'square',
}) {
  const inputRef = useRef(null);

  const [uploading, setUploading] = useState(false);
  const [localError, setLocalError] = useState('');

  const handleFileChange = async (e) => {
    const input = e.target;
    const file = input.files?.[0];

    if (!file || uploading) return;

    setLocalError('');

    // Validate image format
    if (!ALLOWED_TYPES.includes(file.type)) {
      setLocalError(
        'Please select a PNG, JPEG, or WebP image.'
      );
      input.value = '';
      return;
    }

    // Reject empty images
    if (file.size === 0) {
      setLocalError('The selected image is empty.');
      input.value = '';
      return;
    }

    // Validate image size
    if (file.size > MAX_SIZE_BYTES) {
      setLocalError('Image must be 5 MB or smaller.');
      input.value = '';
      return;
    }

    setUploading(true);

    try {
      // Upload through FastAPI
      const res = await uploadApi.uploadImage(file);

      // Validate Cloudinary URL
      if (
        typeof res?.url !== 'string' ||
        !res.url.startsWith('https://')
      ) {
        throw new Error(
          'The upload service did not return a valid image URL.'
        );
      }

      onChange(res.url);

    } catch (err) {
      setLocalError(
        err.message || 'Image upload failed.'
      );
    } finally {
      setUploading(false);
      input.value = '';
    }
  };

  const handleRemove = () => {
    if (uploading) return;

    setLocalError('');
    onChange('');
  };

  const displayError = localError || error;

  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="req">*</span>}
        </label>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          padding: 14,
          border: `1px dashed ${
            displayError
              ? 'var(--danger)'
              : 'var(--border-strong)'
          }`,
          borderRadius: 'var(--radius-sm)',
          background: 'var(--surface-muted)',
        }}
      >
        {value ? (
          <div
            style={{
              position: 'relative',
              flexShrink: 0,
            }}
          >
            <img
              src={value}
              alt={label || 'Uploaded preview'}
              style={{
                width: aspect === 'wide' ? 120 : 76,
                height: 76,
                objectFit: 'cover',
                borderRadius: 8,
                border: '1px solid var(--border)',
                background: '#fff',
              }}
            />

            <button
              type="button"
              aria-label="Remove image"
              onClick={handleRemove}
              disabled={uploading}
              style={{
                position: 'absolute',
                top: -8,
                right: -8,
                width: 22,
                height: 22,
                borderRadius: '50%',
                border: 'none',
                background: 'var(--danger)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={13} />
            </button>
          </div>
        ) : (
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 8,
              background: '#fff',
              border: '1px solid var(--border)',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-subtle)',
              flexShrink: 0,
            }}
          >
            <ImageIcon size={24} />
          </div>
        )}

        <div style={{ flex: 1 }}>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            disabled={uploading}
            style={{ display: 'none' }}
          />

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
          >
            {uploading ? (
              <span className="spinner spinner-dark" />
            ) : (
              <Upload size={14} />
            )}

            {uploading
              ? 'Uploading...'
              : value
                ? 'Replace Image'
                : 'Upload Image'}
          </button>

          <div
            className="form-hint"
            style={{ marginTop: 6 }}
          >
            {hint}
          </div>
        </div>
      </div>

      {displayError && (
        <span className="form-error">
          {displayError}
        </span>
      )}
    </div>
  );
}