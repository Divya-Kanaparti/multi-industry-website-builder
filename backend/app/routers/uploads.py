
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.core.cloudinary_client import upload_image_to_cloudinary
from app.models.user import User
from app.schemas.upload import (
    SingleUploadResponse,
    MultiUploadResponse
)


router = APIRouter(
    prefix="/api/upload",
    tags=["Uploads"]
)


@router.post(
    "",
    response_model=SingleUploadResponse
)
async def upload_single_image(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):
    """Upload a single business image."""

    image_url = await upload_image_to_cloudinary(
        file,
        folder=f"website_builder/user_{current_user.id}"
    )

    return SingleUploadResponse(
        url=image_url
    )


@router.post(
    "/gallery",
    response_model=MultiUploadResponse
)
async def upload_gallery_images(
    files: list[UploadFile] = File(...),
    current_user: User = Depends(get_current_user)
):
    """Upload multiple gallery images."""

    if not files:
        raise HTTPException(
            status_code=400,
            detail="At least one image is required."
        )

    if len(files) > 10:
        raise HTTPException(
            status_code=400,
            detail="Maximum 10 images allowed per upload."
        )

    uploaded_urls = []

    for file in files:
        image_url = await upload_image_to_cloudinary(
            file,
            folder=f"website_builder/user_{current_user.id}/gallery"
        )

        uploaded_urls.append(image_url)

    return MultiUploadResponse(
        urls=uploaded_urls
    )
