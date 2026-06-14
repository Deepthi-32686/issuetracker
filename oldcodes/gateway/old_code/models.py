from sqlalchemy import Column, Integer, String
from database import Base

class Issue(Base):
    __tablename__ = "issues"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    description = Column(String)
    priority = Column(String)
    status = Column(String)

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    fullname = Column(String)

    email = Column(String, unique=True)

    password = Column(String)

    role = Column(String)