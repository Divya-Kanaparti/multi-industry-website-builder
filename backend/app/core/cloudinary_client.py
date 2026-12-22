"""
Cloudinary Image Upload Client (app/core/cloudinary_client.py)
Owner: Member 3 (Backend & APIs) & Member 4 (Database & Deployment)

TODO: What to implement in this file:
1. Configure `cloudinary.config(...)` using `settings.CLOUDINARY_CLOUD_NAME`,
   `settings.CLOUDINARY_API_KEY`, and `settings.CLOUDINARY_API_SECRET`.
2. Implement `async def upload_image_to_cloudinary(file: UploadFile, folder: str = "website_builder") -> str`:
   - Validate `file.content_type` strictly against `{"image/png", "image/jpeg", "image/webp"}`
     (raise HTTP 400 if invalid).
   - Validate max file size (e.g., 5 MB).
   - Upload file bytes via `cloudinary.uploader.upload(...)` (run in threadpool so event loop isn't blocked).
   - Return `result["secure_url"]`.
"""
