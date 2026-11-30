"""Organization Multi-Tenant Management API Endpoints."""

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.api.deps import (
    get_current_user,
    get_current_organization,
    RequireRole,
)
from app.models.user import User
from app.models.organization import Organization
from app.models.membership import OrganizationMembership, UserRole
from app.schemas.organization import (
    OrganizationCreateRequest,
    OrganizationUpdateRequest,
    OrganizationResponse,
)

router = APIRouter()


@router.post(
    "",
    response_model=OrganizationResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create Organization (Multi-Tenant)",
    description=(
        "Create a new organization. The creator automatically receives "
        "'Organization Owner' role through a controlled provisioning flow."
    ),
)
def create_organization(
    payload: OrganizationCreateRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> OrganizationResponse:
    """Provision a new organization and grant Owner role to the creator."""
    org = Organization(
        company_name=payload.company_name.strip(),
        industry_type=payload.industry_type.value,
        email=payload.email.lower(),
        phone=payload.phone.strip() if payload.phone else None,
        address=payload.address.strip() if payload.address else None,
        country=payload.country.strip(),
        time_zone=payload.time_zone.strip(),
        is_active=True,
    )
    db.add(org)
    db.commit()
    db.refresh(org)

    # First organization creator receives Owner access
    membership = OrganizationMembership(
        user_id=current_user.id,
        organization_id=org.id,
        role=UserRole.OWNER.value,
        is_active=True,
    )
    db.add(membership)
    db.commit()

    resp = OrganizationResponse.model_validate(org)
    resp.current_user_role = UserRole.OWNER.value
    return resp


@router.get(
    "/me",
    response_model=OrganizationResponse,
    status_code=status.HTTP_200_OK,
    summary="Get Active Organization Details",
    description="Retrieve details of the active organization (selected via X-Organization-Id header or primary membership).",
)
def get_current_org(
    current_user: User = Depends(get_current_user),
    org: Organization = Depends(get_current_organization),
    db: Session = Depends(get_db),
) -> OrganizationResponse:
    """Return active tenant organization details and current user's role."""
    membership = (
        db.query(OrganizationMembership)
        .filter(
            OrganizationMembership.user_id == current_user.id,
            OrganizationMembership.organization_id == org.id,
        )
        .first()
    )
    user_role = membership.role if membership else None

    resp = OrganizationResponse.model_validate(org)
    resp.current_user_role = user_role
    return resp


@router.patch(
    "/me",
    response_model=OrganizationResponse,
    status_code=status.HTTP_200_OK,
    summary="Update Active Organization Settings",
    description="Update settings of the active organization. Restricted to Organization Owner and Administrator roles.",
)
def update_current_org(
    payload: OrganizationUpdateRequest,
    current_user: User = Depends(get_current_user),
    org: Organization = Depends(get_current_organization),
    membership: OrganizationMembership = Depends(RequireRole([UserRole.OWNER, UserRole.ADMIN])),
    db: Session = Depends(get_db),
) -> OrganizationResponse:
    """Apply updates to the active organization."""
    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        if value is not None:
            if field == "industry_type":
                setattr(org, field, value.value if hasattr(value, "value") else str(value))
            elif isinstance(value, str):
                setattr(org, field, value.strip())
            else:
                setattr(org, field, value)

    db.add(org)
    db.commit()
    db.refresh(org)

    resp = OrganizationResponse.model_validate(org)
    resp.current_user_role = membership.role
    return resp
