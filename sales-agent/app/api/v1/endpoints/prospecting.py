from fastapi import APIRouter, UploadFile, File
from app.services.prospecting import prospecting_service

router = APIRouter()

@router.post("/search")
async def search_leads(query: str):
    return {"message": f"Searching for leads with query: {query}", "leads": []}

@router.post("/import-csv")
async def import_csv(file: UploadFile = File(...)):
    content = await file.read()
    count = await prospecting_service.import_from_csv(content.decode("utf-8"))
    return {"message": f"Successfully imported {count} leads"}

@router.get("/leads")
async def get_leads():
    leads = await prospecting_service.get_all_leads()
    return {"leads": leads}
