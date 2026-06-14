from fastapi import APIRouter, HTTPException, Request
import requests

router = APIRouter()

SPRING_BOOT_URL = "http://localhost:8081"

def get_headers(request: Request):
    headers = {}
    if "authorization" in request.headers:
        headers["Authorization"] = request.headers["authorization"]
    elif "Authorization" in request.headers:
        headers["Authorization"] = request.headers["Authorization"]
    return headers

@router.get("/")
def get_issues(request: Request):
    response = requests.get(f"{SPRING_BOOT_URL}/api/issues", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.post("/")
def create_issue(issue: dict, request: Request):
    response = requests.post(f"{SPRING_BOOT_URL}/api/issues", json=issue, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.get("/stats")
def get_stats(request: Request):
    response = requests.get(f"{SPRING_BOOT_URL}/api/issues/stats", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.get("/{id}")
def get_issue(id: int, request: Request):
    response = requests.get(f"{SPRING_BOOT_URL}/api/issues/{id}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.put("/{id}")
def update_issue(id: int, issue: dict, request: Request):
    response = requests.put(f"{SPRING_BOOT_URL}/api/issues/{id}", json=issue, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.delete("/{id}")
def delete_issue(id: int, request: Request):
    response = requests.delete(f"{SPRING_BOOT_URL}/api/issues/{id}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return {"message": "Issue deleted successfully"}