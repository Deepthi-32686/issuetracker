from fastapi import FastAPI, HTTPException
import requests

app = FastAPI()

SPRING_BOOT_URL = "http://localhost:8080"


@app.get("/")
def home():
    return {
        "message": "FastAPI Gateway Running"
    }


# REGISTER USER
@app.post("/api/users/register")
def register_user(user: dict):

    response = requests.post(
        f"{SPRING_BOOT_URL}/api/users/register",
        json=user
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return response.json()


# LOGIN USER
@app.post("/api/users/login")
def login_user(user: dict):

    response = requests.post(
        f"{SPRING_BOOT_URL}/api/users/login",
        json=user
    )

    print("STATUS =", response.status_code)
    print("TEXT =", response.text)

    return {
        "status": response.status_code,
        "text": response.text
    }


# GET USERS
@app.get("/api/users")
def get_users():

    response = requests.get(
        f"{SPRING_BOOT_URL}/api/users"
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return response.json()


# GET ISSUES
@app.get("/api/issues")
def get_issues():

    response = requests.get(
        f"{SPRING_BOOT_URL}/api/issues"
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return response.json()


# CREATE ISSUE
@app.post("/api/issues")
def create_issue(issue: dict):

    response = requests.post(
        f"{SPRING_BOOT_URL}/api/issues",
        json=issue
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return response.json()


# UPDATE ISSUE
@app.put("/api/issues/{id}")
def update_issue(id: int, issue: dict):

    response = requests.put(
        f"{SPRING_BOOT_URL}/api/issues/{id}",
        json=issue
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return response.json()


# DELETE ISSUE
@app.delete("/api/issues/{id}")
def delete_issue(id: int):

    response = requests.delete(
        f"{SPRING_BOOT_URL}/api/issues/{id}"
    )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=response.text
        )

    return {
        "message": "Issue Deleted Successfully"
    }