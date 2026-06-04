from fastapi import APIRouter

router = APIRouter()

@router.post("/start")
async def start_sequence(lead_id: str, sequence_id: str):
    return {"message": f"Sequence {sequence_id} started for lead {lead_id}", "status": "active"}

@router.get("/{sequence_id}/status")
async def get_sequence_status(sequence_id: str):
    return {"sequence_id": sequence_id, "status": "running", "completion": "15%"}
