from fastapi import APIRouter
from app.api.v1.endpoints import prospecting, outreach, sequences, booking

api_router = APIRouter()
api_router.include_router(prospecting.router, prefix="/prospecting", tags=["prospecting"])
api_router.include_router(outreach.router, prefix="/outreach", tags=["outreach"])
api_router.include_router(sequences.router, prefix="/sequences", tags=["sequences"])
api_router.include_router(booking.router, prefix="/booking", tags=["booking"])
