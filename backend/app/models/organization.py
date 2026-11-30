"""Organization Database Model."""

import enum
from sqlalchemy import Column, String, Boolean
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin


class IndustryType(str, enum.Enum):
    """Permitted industry classification types."""

    FOOD_TRANSPORTATION = "Food Transportation"
    DAIRY = "Dairy"
    FROZEN_FOOD = "Frozen Food"
    PHARMACEUTICAL_COLD_CHAIN = "Pharmaceutical Cold Chain"
    COLD_STORAGE = "Cold Storage"
    OTHER = "Other"


class Organization(Base, TimestampMixin):
    """Multi-tenant Organization entity."""

    __tablename__ = "organizations"

    company_name = Column(String(255), nullable=False, index=True)
    industry_type = Column(String(100), nullable=False, default=IndustryType.OTHER.value)
    email = Column(String(255), nullable=False)
    phone = Column(String(50), nullable=True)
    address = Column(String(500), nullable=True)
    country = Column(String(100), nullable=False, default="United States")
    time_zone = Column(String(100), nullable=False, default="UTC")
    is_active = Column(Boolean, default=True, nullable=False)

    # Multi-tenant memberships
    memberships = relationship(
        "OrganizationMembership",
        back_populates="organization",
        cascade="all, delete-orphan",
    )

    def __repr__(self) -> str:
        return f"<Organization id={self.id} name={self.company_name} industry={self.industry_type}>"
