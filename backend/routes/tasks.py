from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from sqlalchemy.orm import Session
from pydantic import BaseModel
import httpx
import uuid
from typing import Optional

from ..database import get_db
from ..models import Interaction, Evaluation

router = APIRouter()

# Pydantic models for request/response
class TaskRequest(BaseModel):
    user_query: str
    scenario_tag: str
    model: str = "llama3.2:latest"

class TaskResponse(BaseModel):
    task_id: str
    response: str
    scenario_tag: str
    model: str

OLLAMA_URL = "http://localhost:11434/api/generate"

@router.post("/run_task", response_model=TaskResponse)
async def run_task(request: TaskRequest, db: Session = Depends(get_db)):
    """
    Sends a query to the local Ollama instance and logs the interaction.
    """
    task_id = str(uuid.uuid4())
    
    # 1. Call Ollama
    async with httpx.AsyncClient() as client:
        try:
            # Using non-streaming for simplicity
            payload = {
                "model": request.model,
                "prompt": request.user_query,
                "stream": False
            }
            response = await client.post(OLLAMA_URL, json=payload, timeout=60.0)
            response.raise_for_status()
            ollama_data = response.json()
            model_response = ollama_data.get("response", "")
        except httpx.RequestError as e:
            raise HTTPException(status_code=503, detail=f"Ollama not available: {str(e)}")
        except Exception as e:
             raise HTTPException(status_code=500, detail=f"Error calling model: {str(e)}")

    # 2. Log Interaction to DB
    db_interaction = Interaction(
        task_id=task_id,
        scenario_tag=request.scenario_tag,
        prompt=request.user_query,
        response=model_response,
        model=request.model
    )
    db.add(db_interaction)
    db.commit()
    db.refresh(db_interaction)

    return TaskResponse(
        task_id=task_id,
        response=model_response,
        scenario_tag=request.scenario_tag,
        model=request.model
    )

@router.get("/interactions")
def get_interactions(skip: int = 0, limit: int = 20, db: Session = Depends(get_db)):
    return db.query(Interaction).order_by(Interaction.created_at.desc()).offset(skip).limit(limit).all()
