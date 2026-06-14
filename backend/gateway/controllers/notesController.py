from fastapi import APIRouter, HTTPException, Request
import requests

router = APIRouter()
NODEJS_URL = "http://localhost:5000"

def get_headers(request: Request):
    headers = {}
    if "authorization" in request.headers:
        headers["Authorization"] = request.headers["authorization"]
    elif "Authorization" in request.headers:
        headers["Authorization"] = request.headers["Authorization"]
    return headers

@router.get("/issue/{issueId}")
def get_notes_for_issue(issueId: str, request: Request):
    response = requests.get(f"{NODEJS_URL}/api/notes/issue/{issueId}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.post("/issue/{issueId}")
def add_note_to_issue(issueId: str, note: dict, request: Request):
    response = requests.post(f"{NODEJS_URL}/api/notes/issue/{issueId}", json=note, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.put("/{noteId}")
def update_note(noteId: str, note: dict, request: Request):
    response = requests.put(f"{NODEJS_URL}/api/notes/{noteId}", json=note, headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()

@router.delete("/{noteId}")
def delete_note(noteId: str, request: Request):
    response = requests.delete(f"{NODEJS_URL}/api/notes/{noteId}", headers=get_headers(request))
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.text)
    return response.json()
