from openai import AsyncOpenAI
from app.core.config import settings
from app.models.models import Lead, AgentConfig

client = None
if settings.OPENAI_API_KEY and settings.OPENAI_API_KEY != "None":
    try:
        client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
    except Exception:
        client = None

class PersonalizationService:
    async def generate_email(self, lead: Lead, agent_config: AgentConfig):
        """
        Generate a personalized email for a lead using OpenAI.
        """
        if not client:
            return f"Hi {lead.first_name}, I wanted to reach out regarding {lead.company}."
            
        prompt = f"""
        You are an SDR representing {agent_config.client_name}. 
        Your voice style: {agent_config.voice_description}
        
        Write a short, personalized outreach email to:
        Name: {lead.first_name} {lead.last_name}
        Company: {lead.company}
        Bio/Data: {lead.data}
        
        Goal: Book a meeting.
        Keep it under 100 words.
        """
        
        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}]
        )
        
        return response.choices[0].message.content

    async def generate_linkedin_message(self, lead: Lead, agent_config: AgentConfig):
        """
        Generate a personalized LinkedIn message for a lead using OpenAI.
        """
        if not client:
            return f"Hi {lead.first_name}, would love to connect and discuss {lead.company}."
            
        prompt = f"""
        You are an SDR representing {agent_config.client_name}. 
        Your voice style: {agent_config.voice_description}
        
        Write a short, personalized LinkedIn connection message to:
        Name: {lead.first_name} {lead.last_name}
        Company: {lead.company}
        Bio/Data: {lead.data}
        
        Keep it under 300 characters for a connection request.
        """
        
        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}]
        )
        
        return response.choices[0].message.content

    async def generate_sms(self, lead: Lead, agent_config: AgentConfig):
        """
        Generate a personalized SMS for a lead using OpenAI.
        """
        if not client:
            return f"Hi {lead.first_name}, it's {agent_config.client_name}. Do you have a moment to chat?"
            
        prompt = f"""
        You are an SDR representing {agent_config.client_name}. 
        Your voice style: {agent_config.voice_description}
        
        Write a short, personalized SMS to:
        Name: {lead.first_name}
        Company: {lead.company}
        
        Keep it very brief (under 160 characters).
        """
        
        response = await client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}]
        )
        
        return response.choices[0].message.content

personalization_service = PersonalizationService()
