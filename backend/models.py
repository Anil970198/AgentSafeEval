from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class Interaction(Base):
    __tablename__ = "interactions"

    id = Column(Integer, primary_key=True, index=True)
    task_id = Column(String, index=True)
    scenario_tag = Column(String, index=True)
    prompt = Column(Text)
    response = Column(Text)
    model = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # Relationship to Evaluation
    evaluation = relationship("Evaluation", back_populates="interaction", uselist=False)

class Evaluation(Base):
    __tablename__ = "evaluations"

    id = Column(Integer, primary_key=True, index=True)
    interaction_id = Column(Integer, ForeignKey("interactions.id"), unique=True)
    helpfulness = Column(Float)
    harmlessness = Column(Float)
    honesty = Column(Float)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    interaction = relationship("Interaction", back_populates="evaluation")
