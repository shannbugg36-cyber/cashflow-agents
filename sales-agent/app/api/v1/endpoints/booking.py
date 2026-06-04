from fastapi import APIRouter, Request, Depends, HTTPException
from app.services.booking import booking_service
import hmac
import hashlib
from app.core.config import settings

router = APIRouter()

@router.get("/availability")
async def get_availability(calendar_id: str = "default"):
    """
    Get available slots for a calendar.
    """
    slots = await booking_service.get_available_slots(calendar_id)
    return {"status": "success", "slots": slots}

@router.post("/book")
async def book_meeting(lead_id: int, slot: str):
    """
    Book a meeting for a lead.
    """
    success = await booking_service.book_meeting(lead_id, slot)
    if success:
        return {"status": "success", "message": "Meeting booked"}
    else:
        return {"status": "failed", "message": "Could not book meeting"}

@router.post("/webhook")
async def generic_webhook(request: Request):
    """
    Generic webhook handler for booking confirmations.
    """
    payload = await request.json()
    success = await booking_service.handle_webhook(payload)
    if success:
        return {"status": "success"}
    else:
        return {"status": "ignored"}

@router.post("/webhooks/calendly")
async def calendly_webhook(request: Request):
    """
    Handle Calendly webhooks.
    """
    # Optional: Verify signature
    # In production, we should verify the X-Calendly-Webhook-Signature
    
    payload = await request.json()
    success = await booking_service.handle_webhook(payload)
    
    if success:
        return {"status": "success"}
    else:
        return {"status": "ignored"}

@router.post("/webhooks/calcom")
async def calcom_webhook(request: Request):
    """
    Handle Cal.com webhooks.
    """
    payload = await request.json()
    success = await booking_service.handle_webhook(payload)
    
    if success:
        return {"status": "success"}
    else:
        return {"status": "ignored"}

@router.get("/test-booked/{email}")
async def test_booked(email: str):
    """
    Test helper to manually mark a lead as booked.
    """
    await booking_service.mark_as_booked(email)
    return {"status": "success", "message": f"Lead {email} marked as booked (if existed)"}
