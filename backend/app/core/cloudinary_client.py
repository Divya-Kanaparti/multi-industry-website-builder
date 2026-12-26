# import cloudinary
# import cloudinary.uploader

# from cloudinary.exceptions import Error as CloudinaryError
# from fastapi import UploadFile, HTTPException, status
# from starlette.concurrency import run_in_threadpool

# from app.core.config import settings
# from io import BytesIO
# from PIL import Image, UnidentifiedImageError


# # Configure Cloudinary
# cloudinary.config(
#     cloud_name=settings.CLOUDINARY_CLOUD_NAME,
#     api_key=settings.CLOUDINARY_API_KEY,
#     api_secret=settings.CLOUDINARY_API_SECRET,
#     secure=True
# )


# # Allowed image content types
# ALLOWED_CONTENT_TYPES = {
#     "image/png",
#     "image/jpeg",
#     "image/webp"
# }


# # Allowed actual image formats
# ALLOWED_IMAGE_FORMATS = {
#     "PNG": "png",
#     "JPEG": "jpg",
#     "WEBP": "webp"
# }


# # Maximum file size: 5 MB
# MAX_FILE_SIZE = 5 * 1024 * 1024


# async def upload_image_to_cloudinary(
#     file: UploadFile,
#     folder: str = "website_builder"
# ) -> str:
#     """
#     Validate and upload an image to Cloudinary.
#     Returns the secure hosted image URL.
#     """

#     try:

#         # 1. Validate file content type
#         if file.content_type not in ALLOWED_CONTENT_TYPES:
#             raise HTTPException(
#                 status_code=status.HTTP_400_BAD_REQUEST,
#                 detail="Only PNG, JPEG and WEBP images are allowed."
#             )

#         # 2. Read file with maximum size limit
#         file_bytes = await file.read(MAX_FILE_SIZE + 1)

#         if not file_bytes:
#             raise HTTPException(
#                 status_code=400,
#                 detail="Uploaded file is empty."
#             )

#         if len(file_bytes) > MAX_FILE_SIZE:
#             raise HTTPException(
#                 status_code=400,
#                 detail="Image size must not exceed 5 MB."
#             )

#         # 3. Validate actual image content
#         try:
#             with Image.open(BytesIO(file_bytes)) as image:

#                 if image.format not in ALLOWED_IMAGE_FORMATS:
#                     raise HTTPException(
#                         status_code=400,
#                         detail="Only PNG, JPEG and WEBP images are allowed."
#                     )

#                 image_extension = ALLOWED_IMAGE_FORMATS[image.format]

#                 image.verify()

#         except (
#             UnidentifiedImageError,
#             Image.DecompressionBombError,
#             OSError,
#             ValueError
#         ):
#             raise HTTPException(
#                 status_code=400,
#                 detail="Invalid or corrupted image file."
#             )

#         # 4. Upload validated image to Cloudinary
#         try:
#             with BytesIO(file_bytes) as image_buffer:

#                 image_buffer.name = f"upload.{image_extension}"

#                 result = await run_in_threadpool(
#                     cloudinary.uploader.upload,
#                     image_buffer,
#                     folder=folder,
#                     resource_type="image",
#                     unique_filename=True,
#                     overwrite=False
#                 )

#         except CloudinaryError as exc:

#             # Temporary local debugging
#             print("Cloudinary upload error:", str(exc))

#             raise HTTPException(
#                 status_code=status.HTTP_502_BAD_GATEWAY,
#                 detail="Image upload to Cloudinary failed."
#             )

#         # 5. Extract secure image URL
#         image_url = result.get("secure_url")

#         if (
#             not isinstance(image_url, str)
#             or not image_url.startswith("https://")
#         ):
#             raise HTTPException(
#                 status_code=status.HTTP_502_BAD_GATEWAY,
#                 detail="Cloudinary did not return a valid secure image URL."
#             )

#         # 6. Return successful upload URL
#         return image_url

#     finally:

#         # Always close uploaded file
#         await file.close()

import cloudinary
import cloudinary.uploader

from io import BytesIO
from cloudinary.exceptions import Error as CloudinaryError
from fastapi import UploadFile, HTTPException, status
from starlette.concurrency import run_in_threadpool
from PIL import Image, UnidentifiedImageError

from app.core.config import settings


# Configure Cloudinary
cloudinary.config(
    cloud_name=settings.CLOUDINARY_CLOUD_NAME,
    api_key=settings.CLOUDINARY_API_KEY,
    api_secret=settings.CLOUDINARY_API_SECRET,
    secure=True
)


# Allowed image content types
ALLOWED_CONTENT_TYPES = {
    "image/png",
    "image/jpeg",
    "image/webp"
}


# Allowed actual image formats
ALLOWED_IMAGE_FORMATS = {
    "PNG": "png",
    "JPEG": "jpg",
    "WEBP": "webp"
}


# Maximum file size: 5 MB
MAX_FILE_SIZE = 5 * 1024 * 1024


async def upload_image_to_cloudinary(
    file: UploadFile,
    folder: str = "website_builder"
) -> str:
    """
    Validate and upload an image to Cloudinary.
    Return the secure hosted image URL.
    """

    try:

        # 1. Validate file content type
        if file.content_type not in ALLOWED_CONTENT_TYPES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only PNG, JPEG and WEBP images are allowed."
            )

        # 2. Read file with maximum size limit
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

        # 3. Validate actual image content
        try:
            with Image.open(BytesIO(file_bytes)) as image:

                if image.format not in ALLOWED_IMAGE_FORMATS:
                    raise HTTPException(
                        status_code=400,
                        detail="Only PNG, JPEG and WEBP images are allowed."
                    )

                image_extension = ALLOWED_IMAGE_FORMATS[
                    image.format
                ]

                image.verify()

        except (
            UnidentifiedImageError,
            Image.DecompressionBombError,
            OSError,
            ValueError
        ):
            raise HTTPException(
                status_code=400,
                detail="Invalid or corrupted image file."
            ) from None

        # 4. Upload validated image to Cloudinary
        try:
            with BytesIO(file_bytes) as image_buffer:

                image_buffer.name = f"upload.{image_extension}"

                result = await run_in_threadpool(
                    cloudinary.uploader.upload,
                    image_buffer,
                    folder=folder,
                    resource_type="image",
                    unique_filename=True,
                    overwrite=False
                )

        except CloudinaryError:
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Image upload to Cloudinary failed."
            ) from None

        # 5. Extract secure image URL
        image_url = result.get("secure_url")

        if (
            not isinstance(image_url, str)
            or not image_url.startswith("https://")
        ):
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Cloudinary did not return a valid secure image URL."
            )

        # 6. Return successful upload URL
        return image_url

    finally:

        # Always close uploaded file
        await file.close()