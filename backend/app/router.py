from fastapi import APIRouter, Body
from .services import generate_path

router = APIRouter()

@router.post('/recommend')
async def recommend(payload: dict = Body(...)):
    return await generate_path(payload)
