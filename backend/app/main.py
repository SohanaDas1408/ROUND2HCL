from fastapi import FastAPI
from .router import router

app = FastAPI(title='Personalized Learning Path Recommender')
app.include_router(router)
