from fastapi import APIRouter
from services.spring_service import *

router = APIRouter()


@router.get("/api/issues")
def get_issues():
    return get_data(
        "/api/issues"
    )


@router.post("/api/issues")
def create_issue(issue: dict):
    return post_data(
        "/api/issues",
        issue
    )


@router.put("/api/issues/{id}")
def update_issue(id: int, issue: dict):
    return put_data(
        f"/api/issues/{id}",
        issue
    )


@router.delete("/api/issues/{id}")
def delete_issue(id: int):
    return delete_data(
        f"/api/issues/{id}"
    )