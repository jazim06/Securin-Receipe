from sqlalchemy import Column, Integer, Float, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from database import Base


class Recipe(Base):
    __tablename__ = "recipes"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    cuisine = Column(String(255))
    title = Column(String(500))
    rating = Column(Float, nullable=True)
    prep_time = Column(Integer, nullable=True)
    cook_time = Column(Integer, nullable=True)
    total_time = Column(Integer, nullable=True)
    description = Column(Text)
    nutrients = Column(JSONB)
    serves = Column(String(100))
