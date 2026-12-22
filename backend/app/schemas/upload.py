from pydantic import BaseModel, HttpUrl


class SingleUploadResponse(BaseModel):
    url: HttpUrl
    public_id: str | None = None


class MultiUploadResponse(BaseModel):
    urls: list[HttpUrl]