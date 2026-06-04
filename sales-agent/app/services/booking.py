from app.core.config import settings
from app.models.models import Lead
from app.core.db import AsyncSessionLocal
from sqlalchemy.future import select
import logging

logger = logging.getLogger(__name__)

class BookingService:
    async def get_available_slots(self, calendar_id: str):
        """
        Fetch available slots from Calendly or Cal.com.
        """
        if not settings.BOOKING_API_KEY:
            logger.warning("MOCK: Fetching available slots (no API key)")
            return ["2026-06-10T10:00:00Z", "2026-06-10T11:00:00Z", "2026-06-11T14:00:00Z"]
        
        # Real API call logic would go here
        return ["2026-06-10T10:00:00Z"]

    async def book_meeting(self, lead_id: int, slot: str):
        """
        Automatically book a meeting for a lead at a specific slot.
        """
        async with AsyncSessionLocal() as session:
            lead = await session.get(Lead, lead_id)
            if not lead:
                return False

            if not settings.BOOKING_API_KEY:
                logger.warning(f"MOCK: Booking meeting for {lead.email} at {slot}")
                await self.mark_as_booked(lead.email)
                return True

            # Real API call logic to book would go here
            await self.mark_as_booked(lead.email)
            return True

    async def create_scheduling_link(self, lead: Lead):
        """
        Generate a scheduling link for the lead.
        """
        if settings.BOOKING_VENDOR == "calendly":
            # For Calendly, we might return a static link or call the API for a one-time link
            # For now, returning a mock link with lead email as a tracking param
            return f"https://calendly.com/sales-team/demo?email={lead.email}"
        else:
            return f"https://cal.com/sales-team/demo?email={lead.email}"

    async def handle_webhook(self, payload: dict):
        """
        Handle incoming booking webhooks.
        """
        logger.info(f"Received booking webhook: {payload}")
        
        email = None
        event_type = payload.get("event")
        
        if settings.BOOKING_VENDOR == "calendly":
            # Calendly V2 webhook structure
            # event: invitee.created
            # payload contains invitee email
            invitee = payload.get("payload", {}).get("invitee", {})
            email = invitee.get("email")
        elif settings.BOOKING_VENDOR == "cal.com":
            # Cal.com webhook structure
            # payload contains attendee email
            attendees = payload.get("payload", {}).get("attendees", [])
            if attendees:
                email = attendees[0].get("email")

        if email:
            await self.mark_as_booked(email)
            return True
        
        return False

    async def mark_as_booked(self, email: str):
        """
        Update lead status to 'booked' in the database.
        """
        async with AsyncSessionLocal() as session:
            stmt = select(Lead).where(Lead.email == email)
            result = await session.execute(stmt)
            lead = result.scalar_one_or_none()
            
            if lead:
                lead.status = "booked"
                logger.info(f"Lead {email} marked as booked.")
                await session.commit()
            else:
                logger.warning(f"Lead with email {email} not found during booking update.")

booking_service = BookingService()
