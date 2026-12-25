from sqlalchemy import ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship
from database import Base

class GalleryImage(Base):
    __tablename__ = "gallery_images"
    id: Mapped[int] = mapped_column(primary_key=True)
    business_id: Mapped[int] = mapped_column(ForeignKey("business_profiles.id", ondelete="CASCADE"), index=True, nullable=False)
    image_url: Mapped[str] = mapped_column(String(2048), nullable=False)
    business: Mapped["BusinessProfile"] = relationship(back_populates="gallery_images")
