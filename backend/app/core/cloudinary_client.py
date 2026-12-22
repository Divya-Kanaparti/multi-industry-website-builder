
import cloudinary
import cloudinary.uploader

from fastapi import UploadFile, HTTPException, status
from starlette.concurrency import run_in_threadpool

from app.core.config import settings


# Configure Cloudinary
cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET,
    secure=True
)


# Allowed image formats
ALLOWED_CONTENT_TYPES = {
    "image/png",
    "image/jpeg",
    "image/webp"
}

# Maximum file size: 5 MB
MAX_FILE_SIZE = 5 * 1024 * 1024


async def upload_image_to_cloudinary(
    file: UploadFile,
    folder: str = "website_builder"
) -> str:
    """
    Validate and upload an image to Cloudinary.
    Returns the secure hosted image URL.
    """

    # Validate file type
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only PNG, JPEG and WEBP images are allowed."
        )

    # Read file contents
    file_bytes = await file.read()

    # Validate file size
    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Image size must not exceed 5 MB."
        )

    if not file_bytes:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty."
        )

    try:
        # Upload in a separate thread to avoid blocking the event loop
        result = await run_in_threadpool(
            cloudinary.uploader.upload,
            file_bytes,
            folder=folder,
            resource_type="image"
        )

        return result["secure_url"]

    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Image upload failed."
        ) from exc

    finally:
        await file.close()
