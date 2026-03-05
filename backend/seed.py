"""
Seed script: Parses the JSON file and loads recipe data into PostgreSQL.
Handles NaN values by converting them to None (NULL in DB).
"""
import json
import math
import sys
import os

from database import engine, SessionLocal, Base
from models import Recipe


def clean_value(value):
    """Convert NaN or invalid numeric values to None."""
    if value is None:
        return None
    if isinstance(value, float) and math.isnan(value):
        return None
    if isinstance(value, str) and value.strip().lower() == "nan":
        return None
    return value


def clean_int(value):
    """Convert to int, handling NaN and float inputs."""
    cleaned = clean_value(value)
    if cleaned is None:
        return None
    try:
        return int(cleaned)
    except (ValueError, TypeError):
        return None


def clean_float(value):
    """Convert to float, handling NaN."""
    cleaned = clean_value(value)
    if cleaned is None:
        return None
    try:
        return float(cleaned)
    except (ValueError, TypeError):
        return None


def seed_database(json_path: str):
    # Create tables
    Base.metadata.create_all(bind=engine)

    # Read JSON
    with open(json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    db = SessionLocal()

    try:
        # Clear existing data
        db.query(Recipe).delete()
        db.commit()

        recipes = []
        nan_count = 0
        total = len(data)

        for key, record in data.items():
            # Clean numeric fields — NaN → None
            rating = clean_float(record.get("rating"))
            prep_time = clean_int(record.get("prep_time"))
            cook_time = clean_int(record.get("cook_time"))
            total_time = clean_int(record.get("total_time"))

            if rating is None and record.get("rating") is not None:
                nan_count += 1
            if prep_time is None and record.get("prep_time") is not None:
                nan_count += 1
            if cook_time is None and record.get("cook_time") is not None:
                nan_count += 1
            if total_time is None and record.get("total_time") is not None:
                nan_count += 1

            recipe = Recipe(
                cuisine=record.get("cuisine", ""),
                title=record.get("title", ""),
                rating=rating,
                prep_time=prep_time,
                cook_time=cook_time,
                total_time=total_time,
                description=record.get("description", ""),
                nutrients=record.get("nutrients"),
                serves=record.get("serves", ""),
            )
            recipes.append(recipe)

            # Batch insert every 500 records
            if len(recipes) >= 500:
                db.bulk_save_objects(recipes)
                db.commit()
                recipes = []

        # Insert remaining
        if recipes:
            db.bulk_save_objects(recipes)
            db.commit()

        print(f"Seeding complete!")
        print(f"  Total records inserted: {total}")
        print(f"  NaN values converted to NULL: {nan_count}")

    except Exception as e:
        db.rollback()
        print(f"Error seeding database: {e}", file=sys.stderr)
        raise
    finally:
        db.close()


if __name__ == "__main__":
    json_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        os.path.expanduser("~"), "Downloads", "US_recipes_null.json"
    )
    print(f"Reading JSON from: {json_path}")
    seed_database(json_path)
