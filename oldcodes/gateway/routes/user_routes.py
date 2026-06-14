from fastapi import APIRouter
from services.spring_service import *

router = APIRouter()


@router.post("/api/users/register")
def register_user(user: dict):
    return post_data(
        "/api/users/register",
        user
    )


@router.get("/api/users")
def get_users():
    return get_data(
        "/api/users"
    )