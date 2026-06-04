from datetime import datetime, timedelta
from sqlalchemy.future import select
from app.models.models import Lead, Sequence, SequenceExecution, OutreachLog, AgentConfig
from app.core.db import AsyncSessionLocal
from app.services.outreach.email import email_service
from app.services.outreach.linkedin import linkedin_service
from app.services.outreach.sms import sms_service
from app.services.outreach.personalization import personalization_service

class SequenceService:
    async def start_sequence(self, lead_id: int, sequence_id: int):
        async with AsyncSessionLocal() as session:
            async with session.begin():
                execution = SequenceExecution(
                    lead_id=lead_id,
                    sequence_id=sequence_id,
                    current_step=0,
                    status="active",
                    next_action_at=datetime.utcnow()
                )
                session.add(execution)
            await session.commit()
        return True

    async def run_pending_actions(self):
        """
        Check for sequence steps that are due and execute them.
        """
        async with AsyncSessionLocal() as session:
            # Find active executions where next_action_at <= now
            stmt = select(SequenceExecution).where(
                SequenceExecution.status == "active",
                SequenceExecution.next_action_at <= datetime.utcnow()
            )
            result = await session.execute(stmt)
            executions = result.scalars().all()
            execution_ids = [e.id for e in executions]
            
        for exec_id in execution_ids:
            async with AsyncSessionLocal() as session:
                execution = await session.get(SequenceExecution, exec_id)
                if execution and execution.status == "active":
                    await self.execute_step(session, execution)

    async def execute_step(self, session: AsyncSessionLocal, execution: SequenceExecution):
        # Get lead and sequence details
        lead = await session.get(Lead, execution.lead_id)
        sequence = await session.get(Sequence, execution.sequence_id)
        
        # For now, let's assume a default agent config if not found
        # In production, we'd look this up per client/lead
        agent_config_stmt = select(AgentConfig).limit(1)
        agent_config_result = await session.execute(agent_config_stmt)
        agent_config = agent_config_result.scalar_one_or_none()
        
        if not agent_config:
            agent_config = AgentConfig(
                client_name="CashFlow Agents",
                voice_description="Professional, helpful, and direct.",
                outreach_channels=["email"]
            )

        steps = sequence.steps # List of dicts
        if execution.current_step >= len(steps):
            execution.status = "completed"
            await session.commit()
            return

        step = steps[execution.current_step]
        action_type = step.get("type") # email, linkedin, etc.
        
        content = ""
        external_id = None
        channel = action_type

        if action_type == "email":
            # Generate personalized email body
            content = await personalization_service.generate_email(lead, agent_config)
            subject = step.get("subject", "Following up")
            external_id = await email_service.send(lead.email, subject, content)
        
        elif action_type == "linkedin":
            # Generate personalized LinkedIn message
            content = await personalization_service.generate_linkedin_message(lead, agent_config)
            # For connection requests, content is used as the message
            external_id = await linkedin_service.connect(lead.linkedin_url, content)

        elif action_type == "sms":
            # Generate personalized SMS
            content = await personalization_service.generate_sms(lead, agent_config)
            external_id = await sms_service.send(lead.phone_number, content)
        
        if external_id:
            log = OutreachLog(
                lead_id=lead.id,
                channel=channel,
                action_type="sequence-step",
                external_id=str(external_id) if external_id is not True else "linkedin_msg",
                status="sent",
                content=content
            )
            session.add(log)
            
            # Update execution for next step
            execution.current_step += 1
            execution.last_action_at = datetime.utcnow()
            
            if execution.current_step < len(steps):
                delay_days = steps[execution.current_step].get("delay_days", 1)
                execution.next_action_at = datetime.utcnow() + timedelta(days=delay_days)
            else:
                execution.status = "completed"
            
            await session.commit()
        else:
            # If failed, we might want to retry later or mark as failed
            # For now, just log and skip
            print(f"Failed to execute {action_type} for lead {lead.id}")

sequence_service = SequenceService()
