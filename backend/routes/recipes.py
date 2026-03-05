import re
from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, cast, Float, text
from sqlalchemy.orm import Session

from database import get_db
from models import Recipe

router = APIRouter(prefix="/api")


def parse_operator_value(param: str):
    """Parse operator-prefixed values like '>=4.5', '<=400', '=100'."""
    match = re.match(r"^(>=|<=|>|<|=)?\s*(.+)$", param.strip())
    if not match:
        return "=", param
    op = match.group(1) or "="
    val = match.group(2).strip()
    return op, val


def apply_numeric_filter(query, column, param_value: str):
    """Apply a numeric filter with operator support."""
    op, val_str = parse_operator_value(param_value)
    try:
        val = float(val_str)
    except ValueError:
        return query

    if op == ">=":
        query = query.filter(column >= val)
    elif op == "<=":
        query = query.filter(column <= val)
    elif op == ">":
        query = query.filter(column > val)
    elif op == "<":
        query = query.filter(column < val)
    else:
        query = query.filter(column == val)

    return query


@router.get("/recipes")
def get_all_recipes(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Get all recipes paginated and sorted by rating (descending)."""
    total = db.query(func.count(Recipe.id)).scalar()

    offset = (page - 1) * limit
    recipes = (
        db.query(Recipe)
        .order_by(Recipe.rating.desc().nullslast())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "page": page,
        "limit": limit,
        "total": total,
        "data": [_recipe_to_dict(r) for r in recipes],
    }


@router.get("/recipes/search")
def search_recipes(
    calories: Optional[str] = Query(None),
    title: Optional[str] = Query(None),
    cuisine: Optional[str] = Query(None),
    total_time: Optional[str] = Query(None),
    rating: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """Search recipes based on various filters."""
    query = db.query(Recipe)

    if title:
        query = query.filter(Recipe.title.ilike(f"%{title}%"))

    if cuisine:
        query = query.filter(Recipe.cuisine.ilike(f"%{cuisine}%"))

    if rating:
        query = apply_numeric_filter(query, Recipe.rating, rating)

    if total_time:
        query = apply_numeric_filter(query, Recipe.total_time, total_time)

    if calories:
        # Extract numeric part from nutrients->>'calories' (e.g. "389 kcal" → 389)
        op, val_str = parse_operator_value(calories)
        try:
            cal_val = float(val_str)
        except ValueError:
            cal_val = None

        if cal_val is not None:
            # Cast the numeric portion of the calories string to float
            cal_expression = cast(
                func.regexp_replace(
                    Recipe.nutrients["calories"].astext,
                    r"[^0-9.]",
                    "",
                    "g",
                ),
                Float,
            )
            if op == ">=":
                query = query.filter(cal_expression >= cal_val)
            elif op == "<=":
                query = query.filter(cal_expression <= cal_val)
            elif op == ">":
                query = query.filter(cal_expression > cal_val)
            elif op == "<":
                query = query.filter(cal_expression < cal_val)
            else:
                query = query.filter(cal_expression == cal_val)

    total = query.count()
    offset = (page - 1) * limit
    recipes = (
        query.order_by(Recipe.rating.desc().nullslast())
        .offset(offset)
        .limit(limit)
        .all()
    )

    return {
        "page": page,
        "limit": limit,
        "total": total,
        "data": [_recipe_to_dict(r) for r in recipes],
    }


def _recipe_to_dict(recipe: Recipe) -> dict:
    return {
        "id": recipe.id,
        "title": recipe.title,
        "cuisine": recipe.cuisine,
        "rating": recipe.rating,
        "prep_time": recipe.prep_time,
        "cook_time": recipe.cook_time,
        "total_time": recipe.total_time,
        "description": recipe.description,
        "nutrients": recipe.nutrients,
        "serves": recipe.serves,
    }
