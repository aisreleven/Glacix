"""Organization Membership and Role Database Model."""

import enum
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship

from app.models.base import Base, TimestampMixin


class UserRole(str, enum.Enum):
    """GLACIX User Role enumeration."""

    OWNER = "Organization Owner"
    ADMIN = "Administrator"
    FLEET_MANAGER = "Fleet Manager"
    OPERATOR = "Operator"
    VIEWER = "Viewer"


class OrganizationMembership(Base, TimestampMixin):
    """Associates a User with an Organization under a designated Role."""

    __tablename__ = "organization_memberships"

    user_id = Column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    organization_id = Column(
        Integer,
        ForeignKey("organizations.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    role = Column(String(50), nullable=False, default=UserRole.VIEWER.value)
    is_active = Column(Boolean, default=True, nullable=False)

    # Relationships
    user = relationship("User", back_populates="memberships")
    organization = relationship("Organization", back_populates="memberships")

    __table_args__ = (
        UniqueConstraint("user_id", "organization_id", name="uq_user_organization"),
    )

    def __repr__(self) -> str:
        return f"<Membership user_id={self.user_id} org_id={self.organization_id} role={self.role}>"
