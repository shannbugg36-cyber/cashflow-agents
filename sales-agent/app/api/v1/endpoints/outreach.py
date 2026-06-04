from fastapi import APIRouter, Request, Depends
from app.services.outreach.email import email_service
from app.services.outreach.linkedin import linkedin_service
from app.models.models import OutreachLog
from app.core.db import get_db
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

router = APIRouter()

@router.post("/send-email")
async def send_email(to_email: str, subject: str, body: str, lead_id: int = None, db: AsyncSession = Depends(get_db)):
    external_id = await email_service.send(to_email, subject, body)
    
    if external_id:
        log = OutreachLog(
            lead_id=lead_id,
            channel="email",
            action_type="outreach",
            external_id=external_id,
            status="sent",
            content=body
        )
        db.add(log)
        await db.commit()
        return {"message": f"Email sent to {to_email}", "status": "success", "external_id": external_id}
    else:
        return {"message": f"Failed to send email to {to_email}", "status": "failed"}

@router.post("/send-linkedin")
async def send_linkedin(profile_id: str, message: str, lead_id: int = None, db: AsyncSession = Depends(get_db)):
    success = await linkedin_service.send_message(profile_id, message)
    if success:
        log = OutreachLog(
            lead_id=lead_id,
            channel="linkedin",
            action_type="outreach",
            status="sent",
            content=message
        )
        db.add(log)
        await db.commit()
        return {"message": f"LinkedIn message sent to {profile_id}", "status": "success"}
    else:
        return {"message": f"Failed to send LinkedIn message to {profile_id}", "status": "failed"}

@router.post("/linkedin-connect")
async def linkedin_connect(profile_id: str, message: str = None, lead_id: int = None, db: AsyncSession = Depends(get_db)):
    success = await linkedin_service.connect(profile_id, message)
    if success:
        log = OutreachLog(
            lead_id=lead_id,
            channel="linkedin",
            action_type="connection_request",
            status="sent",
            content=message
        )
        db.add(log)
        await db.commit()
        return {"message": f"LinkedIn connection request sent to {profile_id}", "status": "success"}
    else:
        return {"message": f"Failed to send LinkedIn connection request to {profile_id}", "status": "failed"}

@router.get("/linkedin-scrape/{profile_id}")
async def linkedin_scrape(profile_id: str):
    profile = await linkedin_service.scrape_profile(profile_id)
    if profile:
        return {"status": "success", "profile": profile}
    else:
        return {"status": "failed", "message": "Could not scrape profile"}

@router.post("/webhooks/resend")
async def resend_webhook(request: Request, db: AsyncSession = Depends(get_db)):
    """
    Handle webhooks from Resend for delivery tracking, bounces, opens, and clicks.
    """
    data = await request.json()
    event_type = data.get("type")
    payload = data.get("data", {})
    external_id = payload.get("email_id")
    
    if external_id:
        stmt = select(OutreachLog).where(OutreachLog.external_id == external_id)
        result = await db.execute(stmt)
        log = result.scalar_one_or_none()
        
        if log:
            # event_type can be email.sent, email.delivered, email.opened, email.clicked, email.bounced, etc.
            status_map = {
                "email.sent": "sent",
                "email.delivered": "delivered",
                "email.opened": "opened",
                "email.clicked": "clicked",
                "email.bounced": "bounced",
                "email.complained": "complained",
                "email.delivery_delayed": "delayed"
            }
            log.status = status_map.get(event_type, log.status)
            await db.commit()
            
    return {"status": "ok"}

@router.post("/send-sms")
async def send_sms(phone_number: str, message: str, lead_id: int = None, db: AsyncSession = Depends(get_db)):
    from app.services.outreach.sms import sms_service
    external_id = await sms_service.send_sms(phone_number, message)
    
    if external_id:
        log = OutreachLog(
            lead_id=lead_id,
            channel="sms",
            action_type="outreach",
            external_id=external_id,
            status="sent",
            content=message
        )
        db.add(log)
        await db.commit()
        return {"message": f"SMS sent to {phone_number}", "status": "success", "external_id": external_id}
    else:
        return {"message": f"Failed to send SMS to {phone_number}", "status": "failed"}

@router.post("/webhooks/twilio")
async def twilio_webhook(request: Request, db: AsyncSession = Depends(get_db)):
    """
    Handle webhooks from Twilio for SMS status updates.
    """
    form_data = await request.form()
    message_sid = form_data.get("MessageSid")
    message_status = form_data.get("MessageStatus") # delivered, failed, undelivered, sent, etc.
    
    if message_sid:
        stmt = select(OutreachLog).where(OutreachLog.external_id == message_sid)
        result = await db.execute(stmt)
        log = result.scalar_one_or_none()
        
        if log:
            log.status = message_status
            await db.commit()
            
    return {"status": "ok"}
