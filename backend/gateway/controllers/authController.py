from fastapi import APIRouter, HTTPException, Request
import requests

router = APIRouter()

SPRING_BOOT_URL = "http://localhost:8081/api/auth"

@router.post("/login")
def login_user(user: dict):
    response = requests.post(f"{SPRING_BOOT_URL}/login", json=user)
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.post("/register")
def register_user(user: dict):
    response = requests.post(f"{SPRING_BOOT_URL}/register", json=user)
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.text if response.text else "Success"
