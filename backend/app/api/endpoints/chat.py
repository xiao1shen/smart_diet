from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...database import get_db
from ... import models, schemas

router = APIRouter()


@router.get("/messages", response_model=schemas.ChatMessagesResponse)
def list_messages(user_id: int, db: Session = Depends(get_db)):
    messages = (
        db.query(models.ChatMessage)
        .filter(models.ChatMessage.user_id == user_id)
        .order_by(models.ChatMessage.id.asc())
        .all()
    )
    return {"messages": messages}


@router.post("/send", response_model=schemas.ChatMessageOut)
def send_message(payload: schemas.ChatSendRequest, db: Session = Depends(get_db)):
    message = models.ChatMessage(
        user_id=payload.user_id,
        role="user",
        content=payload.content,
    )
    db.add(message)
    db.commit()
    db.refresh(message)
    return message


@router.get("/suggested", response_model=schemas.SuggestedTopicsResponse)
def suggested_topics():
    return {
        "topics": [
            {"label": "Low-carb dinner tips", "color": "text-chart-4"},
            {"label": "Low sugar fruit list", "color": "text-primary"},
            {"label": "Blood pressure diet notes", "color": "text-destructive"},
            {"label": "Increase protein intake", "color": "text-accent"},
        ]
    }
