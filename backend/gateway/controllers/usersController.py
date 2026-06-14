from fastapi import APIRouter, HTTPException, Request
import requests

router = APIRouter()

SPRING_BOOT_URL = "http://localhost:8081/api/users"

def get_headers(request: Request):
    headers = {}
    if "authorization" in request.headers:
        headers["Authorization"] = request.headers["authorization"]
    elif "Authorization" in request.headers:
        headers["Authorization"] = request.headers["Authorization"]
    return headers

@router.get("/")
def get_users(request: Request):
    response = requests.get(SPRING_BOOT_URL, headers=get_headers(request))
    return response.json()

@router.post("/")
def create_user(user: dict, request: Request):
    response = requests.post(SPRING_BOOT_URL, json=user, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.get("/{id}")
def get_user(id: int, request: Request):
    response = requests.get(f"{SPRING_BOOT_URL}/{id}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.put("/{id}")
def update_user(id: int, user: dict, request: Request):
    response = requests.put(f"{SPRING_BOOT_URL}/{id}", json=user, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.delete("/{id}")
def delete_user(id: int, request: Request):
    response = requests.delete(f"{SPRING_BOOT_URL}/{id}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return {"message": "User deleted successfully"}

@router.get("/dashboard/{id}")
def dashboard(id: int, request: Request):
    response = requests.get(f"{SPRING_BOOT_URL}/dashboard/{id}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()