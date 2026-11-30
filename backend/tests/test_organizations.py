"""Organization Multi-Tenancy and RBAC Integration Tests."""

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.models.membership import OrganizationMembership, UserRole
from app.models.organization import IndustryType


def _register_and_get_token(client: TestClient, email: str, name: str) -> str:
    """Helper to register a user and return their Bearer JWT token."""
    res = client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "password": "Password123!",
            "full_name": name,
        },
    )
    assert res.status_code == 201
    return res.json()["access_token"]


def test_create_organization_assigns_owner(client: TestClient):
    """Test creating an organization automatically assigns 'Organization Owner' role to creator."""
    token = _register_and_get_token(client, "founder@arcticlogistics.com", "Arctic Founder")
    headers = {"Authorization": f"Bearer {token}"}

    payload = {
        "company_name": "Arctic Logistics Global",
        "industry_type": IndustryType.PHARMACEUTICAL_COLD_CHAIN.value,
        "email": "ops@arcticlogistics.com",
        "phone": "+1 555-0199",
        "country": "United States",
        "time_zone": "America/New_York",
    }
    response = client.post("/api/v1/organizations", json=payload, headers=headers)
    assert response.status_code == 201
    data = response.json()
    assert data["company_name"] == "Arctic Logistics Global"
    assert data["industry_type"] == IndustryType.PHARMACEUTICAL_COLD_CHAIN.value
    assert data["current_user_role"] == UserRole.OWNER.value
    assert "id" in data


def test_get_active_organization_me(client: TestClient):
    """Test GET /api/v1/organizations/me retrieves active tenant details and user role."""
    token = _register_and_get_token(client, "owner@dairycorp.com", "Dairy Corp Owner")
    headers = {"Authorization": f"Bearer {token}"}

    client.post(
        "/api/v1/organizations",
        json={
            "company_name": "Dairy Fresh Logistics",
            "industry_type": IndustryType.DAIRY.value,
            "email": "info@dairyfresh.com",
        },
        headers=headers,
    )

    response = client.get("/api/v1/organizations/me", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["company_name"] == "Dairy Fresh Logistics"
    assert data["industry_type"] == IndustryType.DAIRY.value
    assert data["current_user_role"] == UserRole.OWNER.value


def test_update_organization_as_owner(client: TestClient):
    """Test Organization Owner can successfully update organization settings."""
    token = _register_and_get_token(client, "ceo@coldstorage.com", "Cold Storage CEO")
    headers = {"Authorization": f"Bearer {token}"}

    create_resp = client.post(
        "/api/v1/organizations",
        json={
            "company_name": "SubZero Storage Inc",
            "industry_type": IndustryType.COLD_STORAGE.value,
            "email": "contact@subzero.com",
        },
        headers=headers,
    )
    org_id = create_resp.json()["id"]

    patch_resp = client.patch(
        "/api/v1/organizations/me",
        json={
            "company_name": "SubZero Global Cold Storage",
            "phone": "+1 800-SUBZERO",
        },
        headers={"Authorization": f"Bearer {token}", "X-Organization-Id": str(org_id)},
    )
    assert patch_resp.status_code == 200
    updated_data = patch_resp.json()
    assert updated_data["company_name"] == "SubZero Global Cold Storage"
    assert updated_data["phone"] == "+1 800-SUBZERO"


def test_update_organization_as_admin(client: TestClient, db_session: Session):
    """Test Administrator can successfully update organization settings."""
    # 1. Owner creates org
    owner_token = _register_and_get_token(client, "owner_adm@test.com", "Owner")
    org_resp = client.post(
        "/api/v1/organizations",
        json={
            "company_name": "Admin Test Logistics",
            "industry_type": IndustryType.FOOD_TRANSPORTATION.value,
            "email": "admin_test@test.com",
        },
        headers={"Authorization": f"Bearer {owner_token}"},
    )
    org_id = org_resp.json()["id"]

    # 2. Register a second user to be Administrator
    admin_token = _register_and_get_token(client, "admin_user@test.com", "Admin User")

    # Fetch admin user ID from /api/v1/auth/me
    me_resp = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {admin_token}"})
    admin_user_id = me_resp.json()["id"]

    # Add second user as Administrator in db
    membership = OrganizationMembership(
        user_id=admin_user_id,
        organization_id=org_id,
        role=UserRole.ADMIN.value,
        is_active=True,
    )
    db_session.add(membership)
    db_session.commit()

    # 3. Administrator updates org settings
    patch_resp = client.patch(
        "/api/v1/organizations/me",
        json={"phone": "+1 555-ADMIN-UPDATE"},
        headers={"Authorization": f"Bearer {admin_token}", "X-Organization-Id": str(org_id)},
    )
    assert patch_resp.status_code == 200
    assert patch_resp.json()["phone"] == "+1 555-ADMIN-UPDATE"


def test_update_organization_forbidden_for_viewer(client: TestClient, db_session: Session):
    """Test Viewer role is forbidden (403) from updating organization settings."""
    owner_token = _register_and_get_token(client, "org_owner@test.com", "Owner")
    org_resp = client.post(
        "/api/v1/organizations",
        json={
            "company_name": "Strict Access Logistics",
            "industry_type": IndustryType.FROZEN_FOOD.value,
            "email": "strict@test.com",
        },
        headers={"Authorization": f"Bearer {owner_token}"},
    )
    org_id = org_resp.json()["id"]

    # Register Viewer user
    viewer_token = _register_and_get_token(client, "viewer@test.com", "Viewer User")
    me_resp = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {viewer_token}"})
    viewer_user_id = me_resp.json()["id"]

    # Add user as Viewer
    membership = OrganizationMembership(
        user_id=viewer_user_id,
        organization_id=org_id,
        role=UserRole.VIEWER.value,
        is_active=True,
    )
    db_session.add(membership)
    db_session.commit()

    # Attempt to update settings as Viewer -> 403 Forbidden
    response = client.patch(
        "/api/v1/organizations/me",
        json={"company_name": "Hacked Name"},
        headers={"Authorization": f"Bearer {viewer_token}", "X-Organization-Id": str(org_id)},
    )
    assert response.status_code == 403
    assert "requires one of" in response.json()["detail"]


def test_cross_organization_data_isolation(client: TestClient):
    """
    CRITICAL MULTI-TENANT SECURITY TEST:
    Verify that User in Organization A cannot access or modify Organization B's data.
    """
    # 1. Company A owner creates Org A
    token_a = _register_and_get_token(client, "corp_a_user@alpha.com", "User Alpha")
    org_a = client.post(
        "/api/v1/organizations",
        json={
            "company_name": "Company Alpha Cold Chain",
            "industry_type": IndustryType.PHARMACEUTICAL_COLD_CHAIN.value,
            "email": "ops@alpha.com",
        },
        headers={"Authorization": f"Bearer {token_a}"},
    ).json()

    # 2. Company B owner creates Org B
    token_b = _register_and_get_token(client, "corp_b_user@beta.com", "User Beta")
    org_b = client.post(
        "/api/v1/organizations",
        json={
            "company_name": "Company Beta Frozen Freight",
            "industry_type": IndustryType.FROZEN_FOOD.value,
            "email": "ops@beta.com",
        },
        headers={"Authorization": f"Bearer {token_b}"},
    ).json()

    # 3. User Alpha attempts to query Org B by setting X-Organization-Id: <Org B ID>
    cross_access_get = client.get(
        "/api/v1/organizations/me",
        headers={"Authorization": f"Bearer {token_a}", "X-Organization-Id": str(org_b["id"])},
    )
    assert cross_access_get.status_code == 403
    assert "not an active member of this organization" in cross_access_get.json()["detail"]

    # 4. User Alpha attempts to update Org B settings
    cross_access_patch = client.patch(
        "/api/v1/organizations/me",
        json={"company_name": "Malicious Tampering Attempt"},
        headers={"Authorization": f"Bearer {token_a}", "X-Organization-Id": str(org_b["id"])},
    )
    assert cross_access_patch.status_code == 403
    assert "not an active member of this organization" in cross_access_patch.json()["detail"]

    # 5. Verify Org B data remained completely untampered
    legit_get_b = client.get(
        "/api/v1/organizations/me",
        headers={"Authorization": f"Bearer {token_b}", "X-Organization-Id": str(org_b["id"])},
    )
    assert legit_get_b.status_code == 200
    assert legit_get_b.json()["company_name"] == "Company Beta Frozen Freight"
