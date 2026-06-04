from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, JSON
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.sql import func

Base = declarative_base()

class AgentConfig(Base):
    __tablename__ = "agent_configs"
    
    id = Column(Integer, primary_key=True, index=True)
    client_name = Column(String, unique=True, index=True)
    voice_description = Column(String) # For LLM personalization
    outreach_channels = Column(JSON) # ["email", "linkedin", "sms"]
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Lead(Base):
    __tablename__ = "leads"
    
    id = Column(Integer, primary_key=True, index=True)
    first_name = Column(String)
    last_name = Column(String)
    email = Column(String, index=True)
    phone_number = Column(String)
    linkedin_url = Column(String)
    company = Column(String)
    status = Column(String, default="new") # new, contacted, responded, booked, etc.
    data = Column(JSON) # Additional lead info
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Sequence(Base):
    __tablename__ = "sequences"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    steps = Column(JSON) # List of steps with delays and templates
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class SequenceExecution(Base):
    __tablename__ = "sequence_executions"
    
    id = Column(Integer, primary_key=True, index=True)
    lead_id = Column(Integer, ForeignKey("leads.id"))
    sequence_id = Column(Integer, ForeignKey("sequences.id"))
    current_step = Column(Integer, default=0)
    status = Column(String, default="active") # active, paused, completed
    last_action_at = Column(DateTime(timezone=True))
    next_action_at = Column(DateTime(timezone=True))

class OutreachLog(Base):
    __tablename__ = "outreach_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    lead_id = Column(Integer, ForeignKey("leads.id"))
    channel = Column(String) # email, linkedin, sms
    action_type = Column(String) # outreach, follow-up
    external_id = Column(String, index=True) # SendGrid/Resend message ID
    status = Column(String) # sent, delivered, opened, clicked, bounced, failed
    sent_at = Column(DateTime(timezone=True), server_default=func.now())
    content = Column(String)
