from sqlalchemy.future import select
from app.models.models import AgentConfig
from app.core.db import AsyncSessionLocal

class ConfigService:
    async def create_agent_config(self, client_name: str, voice_description: str, outreach_channels: list):
        async with AsyncSessionLocal() as session:
            async with session.begin():
                config = AgentConfig(
                    client_name=client_name,
                    voice_description=voice_description,
                    outreach_channels=outreach_channels
                )
                session.add(config)
            await session.commit()
        return config

    async def get_config(self, client_name: str):
        async with AsyncSessionLocal() as session:
            stmt = select(AgentConfig).where(AgentConfig.client_name == client_name)
            result = await session.execute(stmt)
            return result.scalar_one_or_none()

config_service = ConfigService()
