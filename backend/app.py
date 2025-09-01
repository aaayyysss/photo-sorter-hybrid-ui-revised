from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class RefInput(BaseModel):
    refs: List[str]

class SortInput(BaseModel):
    unsorted: List[str]

@app.get("/api/health")
def health():
    return {"status": "ok", "admin_required": False, "people": [], "n_persons": 0, "dims": None, "timestamp": 1756592823}

@app.post("/api/build_refs")
def build_refs(data: RefInput):
    print("Building reference embeddings for:", data.refs)
    return {"status": "refs built"}

@app.post("/api/sort_photos")
def sort_photos(data: SortInput):
    print("Sorting photos for:", data.unsorted)
    return {"status": "sorted"}
