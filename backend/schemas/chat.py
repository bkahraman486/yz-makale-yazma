from pydantic import BaseModel
from typing import List


class ChatSessionCreate(BaseModel):
    user_id: int
    title: str


class ChatMessageCreate(BaseModel):
    session_id: int
    role: str
    content: str


class ChatSessionResponse(BaseModel):
    id: int
    title: str

    class Config:
        orm_mode = True


class ChatMessageResponse(BaseModel):
    id: int
    role: str
    content: str

    class Config:
        orm_mode = True


class ChatSessionDetailResponse(BaseModel):
    id: int
    title: str
    messages: List[ChatMessageResponse]

    class Config:
        orm_mode = True
