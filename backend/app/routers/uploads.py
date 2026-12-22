"""
Cloudinary Image Upload Router (app/routers/uploads.py)
Owner: Member 3 (Backend & APIs)

Routes (prefix `/api/upload`, Protected via `Depends(get_current_user)`):
- `POST /api/upload` -> accepts single image (`file: UploadFile`) or multiple gallery images (`files: list[UploadFile]`)
  and uploads to Cloudinary, returning secure hosted URL(s).

TODO: Wire `APIRouter(prefix="/api/upload", tags=["Uploads"])` to `cloudinary_client.upload_image_to_cloudinary`.
"""
