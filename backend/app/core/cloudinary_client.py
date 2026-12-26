
import cloudinary
import cloudinary.uploader

from fastapi import UploadFile, HTTPException, status
from starlette.concurrency import run_in_threadpool

from app.core.config import settings
from io import BytesIO
from PIL import Image, UnidentifiedImageError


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

    # Read only up to 5 MB + 1 byte
    file_bytes = await file.read(MAX_FILE_SIZE + 1)

    if not file_bytes:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file is empty."
        )

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="Image size must not exceed 5 MB."
        )

    # Validate actual image content
    try:
        with Image.open(BytesIO(file_bytes)) as image:
            if image.format not in {"PNG", "JPEG", "WEBP"}:
                raise HTTPException(
                    status_code=400,
                    detail="Only PNG, JPEG and WEBP images are allowed."
                )

            image.verify()

    except (UnidentifiedImageError, OSError, ValueError):
        raise HTTPException(
            status_code=400,
            detail="Invalid or corrupted image file."
        )

    finally:
        await file.close()
