from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.recipes import router as recipes_router

app = FastAPI(title="Recipe API", version="1.0.0")

# CORS — allow Vite dev server
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(recipes_router)


@app.get("/")
def root():
    return {"message": "Recipe API is running"}
