from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routes import tasks, evaluations

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AgentSafeEval", version="0.1.0")

# CORS (allow frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(tasks.router, prefix="/api", tags=["tasks"])
app.include_router(evaluations.router, prefix="/api", tags=["evaluations"])

@app.get("/")
def read_root():
    return {"message": "AgentSafeEval Backend is running"}
