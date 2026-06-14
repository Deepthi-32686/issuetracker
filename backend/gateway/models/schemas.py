from pydantic import BaseModel
from typing import Optional

class IssueSchema(BaseModel):
    title: str
    description: str
    status: str

class NoteSchema(BaseModel):
    authorId: str
    content: str
