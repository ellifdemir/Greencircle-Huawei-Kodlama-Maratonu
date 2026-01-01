"""
OpenAI API client for the chatbot
"""
from typing import List, Dict, Optional
from openai import AsyncOpenAI
from loguru import logger

from config import settings


class OpenAIClient:
    """OpenAI API client wrapper"""

    def __init__(self):
        self.client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)
        self.model = settings.OPENAI_MODEL

    async def generate_response(
            self,
            messages: List[Dict[str, str]],
            max_tokens: Optional[int] = 500,
            temperature: float = 0.7
    ) -> str:
        """
        Generate a response using OpenAI API

        Args:
            messages: List of message dictionaries with 'role' and 'content'
            max_tokens: Maximum tokens in response
            temperature: Response creativity (0.0 to 1.0)

        Returns:
            Generated response string
        """
        try:
            logger.info(f"Generating response for {len(messages)} messages")

            response = await self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                max_tokens=max_tokens,
                temperature=temperature,
                stream=False
            )

            content = response.choices[0].message.content
            if not content:
                raise ValueError("Empty response from OpenAI")

            logger.info("Successfully generated response")
            return content.strip()

        except Exception as e:
            logger.error(f"Error generating OpenAI response: {str(e)}")
            raise

    async def generate_suggestions(
            self,
            context: str,
            num_suggestions: int = 3
    ) -> List[str]:
        """
        Generate follow-up suggestions based on context

        Args:
            context: Current conversation context
            num_suggestions: Number of suggestions to generate

        Returns:
            List of suggestion strings
        """
        try:
            prompt = f"""
            Based on this conversation context about carbon footprint reduction:
            "{context}"

            Generate {num_suggestions} brief, actionable follow-up questions or topics 
            that would help the user learn more about reducing their carbon footprint.
            Format as a simple list, one item per line.
            """

            messages = [{"role": "user", "content": prompt}]
            response = await self.generate_response(
                messages=messages,
                max_tokens=200,
                temperature=0.8
            )

            # Parse suggestions from response
            suggestions = [
                line.strip().lstrip('-').lstrip('*').strip()
                for line in response.split('\n')
                if line.strip() and not line.strip().startswith('#')
            ]

            return suggestions[:num_suggestions]

        except Exception as e:
            logger.error(f"Error generating suggestions: {str(e)}")
            return []