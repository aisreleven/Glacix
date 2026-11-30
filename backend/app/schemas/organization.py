"""Organization Request and Response Schemas."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.models.organization import IndustryType


class OrganizationCreateRequest(BaseModel):
    """Payload for creating a new multi-tenant organization."""

    company_name: str = Field(..., min_length=2, max_length=255, description="Official company name")
    industry_type: IndustryType = Field(..., description="Target cold-chain industry vertical")
    email: EmailStr = Field(..., description="Organization primary contact email")
    phone: Optional[str] = Field(None, max_length=50, description="Contact telephone")
    address: Optional[str] = Field(None, max_length=500, description="Headquarters physical address")
    country: str = Field("United States", max_length=100, description="Country of operation")
    time_zone: str = Field("UTC", max_length=100, description="Preferred time zone")


class OrganizationUpdateRequest(BaseModel):
    """Payload for updating organization settings."""

    company_name: Optional[str] = Field(None, min_length=2, max_length=255)
    industry_type: Optional[IndustryType] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = Field(None, max_length=50)
    address: Optional[str] = Field(None, max_length=500)
    country: Optional[str] = Field(None, max_length=100)
    time_zone: Optional[str] = Field(None, max_length=100)


class OrganizationResponse(BaseModel):
    """Public organization details response."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    company_name: str
    industry_type: str
    email: str
    phone: Optional[str] = None
    address: Optional[str] = None
    country: str
    time_zone: str
    is_active: bool
    created_at: datetime
    updated_at: datetime
    current_user_role: Optional[str] = None
