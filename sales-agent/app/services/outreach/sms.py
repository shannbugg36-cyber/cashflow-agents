from twilio.rest import Client
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

class SMSService:
    def __init__(self):
        self.client = None
        if settings.TWILIO_ACCOUNT_SID and settings.TWILIO_AUTH_TOKEN:
            try:
                self.client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
                logger.info("Twilio client initialized successfully.")
            except Exception as e:
                logger.error(f"Failed to initialize Twilio client: {e}")

    async def send(self, phone_number: str, message: str):
        """
        Alias for send_sms to maintain consistency with other outreach services.
        """
        return await self.send_sms(phone_number, message)

    async def send_sms(self, phone_number: str, message: str):
        """
        Send an SMS using Twilio API.
        """
        if not self.client or not settings.TWILIO_PHONE_NUMBER:
            logger.warning(f"MOCK SMS to {phone_number}: {message}")
            return "mock_sid_" + phone_number.replace("+", "")
        
        try:
            message_response = self.client.messages.create(
                body=message,
                from_=settings.TWILIO_PHONE_NUMBER,
                to=phone_number
            )
            logger.info(f"SMS sent successfully to {phone_number}. SID: {message_response.sid}")
            return message_response.sid
        except Exception as e:
            logger.error(f"Error sending SMS via Twilio: {e}")
            return None

sms_service = SMSService()
