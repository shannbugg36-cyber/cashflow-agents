import httpx
from app.core.config import settings

class EmailService:
    async def send(self, to_email: str, subject: str, body: str, from_email: str = "onboarding@resend.dev"):
        """
        Send an email using Resend API if available, otherwise print.
        """
        if settings.RESEND_API_KEY:
            url = "https://api.resend.com/emails"
            headers = {
                "Authorization": f"Bearer {settings.RESEND_API_KEY}",
                "Content-Type": "application/json",
            }
            data = {
                "from": from_email,
                "to": [to_email],
                "subject": subject,
                "html": body,
            }
            async with httpx.AsyncClient() as client:
                response = await client.post(url, headers=headers, json=data)
                if response.status_code == 200 or response.status_code == 201:
                    result = response.json()
                    return result.get("id")
                else:
                    print(f"Failed to send email: {response.text}")
                    return None
        else:
            print(f"MOCK EMAIL to {to_email}: {subject}")
            return "mock_id_" + to_email.replace("@", "_")

email_service = EmailService()
