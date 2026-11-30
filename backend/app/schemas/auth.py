"""Authentication and User Request/Response Schemas."""

from datetime import datetime
from typing import List
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserRegisterRequest(BaseModel):
    """Payload for registering a new user."""

    email: EmailStr = Field(..., description="Unique email address")
    password: str = Field(..., min_length=8, description="Password (at least 8 characters)")
    full_name: str = Field(..., min_length=2, max_length=255, description="Full name of user")


class UserLoginRequest(BaseModel):
    """Payload for authenticating an existing user."""

    email: EmailStr = Field(..., description="Registered email")
    password: str = Field(..., description="Account password")


class TokenResponse(BaseModel):
    """JWT Bearer access token response."""

    access_token: str = Field(..., description="Signed JWT Bearer token")
    token_type: str = Field("bearer", description="Token type")
    expires_in: int = Field(..., description="Seconds until expiration")


class UserMembershipSummary(BaseModel):
    """Summary of user's role in an organization."""

    model_config = ConfigDict(from_attributes=True)

    organization_id: int
    company_name: str
    industry_type: str
    role: str
    is_active: bool


class UserResponse(BaseModel):
    """Public user profile response."""

    model_config = ConfigDict(from_attributes=True)

    id: int
    email: EmailStr
    full_name: str
    is_active: bool
    created_at: datetime
    memberships: List[UserMembershipSummary] = []
