import csv
import io
from sqlalchemy.future import select
from app.models.models import Lead
from app.core.db import AsyncSessionLocal

class ProspectingService:
    async def import_from_csv(self, csv_content: str):
        """
        Import leads from a CSV string.
        Expected columns: first_name, last_name, email, phone_number, company, linkedin_url
        """
        f = io.StringIO(csv_content)
        reader = csv.DictReader(f)
        leads_added = 0
        
        async with AsyncSessionLocal() as session:
            async with session.begin():
                for row in reader:
                    lead = Lead(
                        first_name=row.get("first_name"),
                        last_name=row.get("last_name"),
                        email=row.get("email"),
                        phone_number=row.get("phone_number"),
                        company=row.get("company"),
                        linkedin_url=row.get("linkedin_url"),
                        status="new"
                    )
                    session.add(lead)
                    leads_added += 1
            await session.commit()
            
        return leads_added

    async def get_lead_by_email(self, email: str):
        async with AsyncSessionLocal() as session:
            stmt = select(Lead).where(Lead.email == email)
            result = await session.execute(stmt)
            return result.scalar_one_or_none()

    async def get_all_leads(self):
        async with AsyncSessionLocal() as session:
            result = await session.execute(select(Lead))
            return result.scalars().all()

prospecting_service = ProspectingService()
