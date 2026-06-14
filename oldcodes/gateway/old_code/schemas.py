from pydantic import BaseModel

class IssueCreate(BaseModel):

    title: str
    description: str
    priority: str
    status: str

class UserCreate(BaseModel):

    fullname: str

    email: str

    password: str

    role: str