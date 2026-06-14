from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from controllers import issuesController, notesController, usersController

app = FastAPI(title="Issue Tracker Gateway", description="API Gateway routing to microservices")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "FastAPI API Gateway Running for Issue Tracker"}

# Include routers from controllers
from controllers import authController
app.include_router(authController.router, prefix="/api/auth", tags=["Auth"])
app.include_router(issuesController.router, prefix="/api/issues", tags=["Issues"])
app.include_router(notesController.router, prefix="/api/notes", tags=["Private Notes"])
app.include_router(
    usersController.router,
    prefix="/api/users",
    tags=["Users"]
)