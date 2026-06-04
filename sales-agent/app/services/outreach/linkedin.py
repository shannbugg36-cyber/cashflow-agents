from linkedin_api import Linkedin
from app.core.config import settings
import logging

logger = logging.getLogger(__name__)

class LinkedInService:
    def __init__(self):
        self.api = None
        if settings.LINKEDIN_USERNAME and settings.LINKEDIN_PASSWORD:
            try:
                self.api = Linkedin(settings.LINKEDIN_USERNAME, settings.LINKEDIN_PASSWORD)
                logger.info("LinkedIn API initialized successfully.")
            except Exception as e:
                logger.error(f"Failed to initialize LinkedIn API: {e}")

    async def send_message(self, profile_id: str, message: str):
        """
        Send a LinkedIn message to a contact.
        """
        if not self.api:
            logger.warning(f"MOCK LinkedIn Message to {profile_id}: {message}")
            return True
        
        try:
            # profile_id can be the public id or the URN
            self.api.send_message(message, recipients=[profile_id])
            return True
        except Exception as e:
            logger.error(f"Error sending LinkedIn message: {e}")
            return False

    async def connect(self, profile_id: str, message: str = None):
        """
        Send a connection request.
        """
        if not self.api:
            logger.warning(f"MOCK LinkedIn Connection Request to {profile_id} with message: {message}")
            return True
        
        try:
            self.api.add_connection(profile_id, message=message)
            return True
        except Exception as e:
            logger.error(f"Error sending LinkedIn connection request: {e}")
            return False

    async def scrape_profile(self, public_id: str):
        """
        Scrape basic profile info for enrichment.
        """
        if not self.api:
            logger.warning(f"MOCK LinkedIn Profile Scrape for {public_id}")
            return {"public_id": public_id, "name": "Mock User", "headline": "Mock Professional"}
        
        try:
            profile = self.api.get_profile(public_id)
            return profile
        except Exception as e:
            logger.error(f"Error scraping LinkedIn profile: {e}")
            return None

linkedin_service = LinkedInService()
