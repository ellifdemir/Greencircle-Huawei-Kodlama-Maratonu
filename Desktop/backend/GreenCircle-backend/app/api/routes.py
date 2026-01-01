"""
API routes for the carbon footprint chatbot
"""
from typing import Dict, Any
from fastapi import APIRouter, HTTPException, status
from loguru import logger

from ..models.schemas import (
    ChatRequest, ChatResponse, ErrorResponse,
    HealthResponse
)
from ..core.chatbot import CarbonFootprintChatbot





# Create router
router = APIRouter()

# Initialize chatbot
chatbot = CarbonFootprintChatbot()


@router.post(
    "/chat",
    response_model=ChatResponse,
    summary="Chat with the carbon footprint assistant",
    description="Send a message to the carbon footprint chatbot and receive personalized advice"
)
async def chat(request: ChatRequest) -> ChatResponse:
    """
    Process user message and return chatbot response
    """
    try:
        logger.info(f"Received chat request: {request.message[:100]}...")

        # Process the message
        result = await chatbot.process_message(
            user_message=request.message,
            conversation_id=request.conversation_id,
            user_context=request.user_context
        )

        return ChatResponse(
            response=result["response"],
            conversation_id=result["conversation_id"],
            suggestions=result.get("suggestions"),
            carbon_tips=result.get("carbon_tips")
        )

    except Exception as e:
        logger.error(f"Error in chat endpoint: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to process message: {str(e)}"
        )


@router.get(
    "/conversation/{conversation_id}",
    summary="Get conversation history",
    description="Retrieve the conversation history for a specific conversation ID"
)
async def get_conversation(conversation_id: str) -> Dict[str, Any]:
    """
    Get conversation history
    """
    try:
        history = chatbot.get_conversation_history(conversation_id)

        # Filter out system messages for API response
        user_history = [
            msg for msg in history
            if msg.get("role") != "system"
        ]

        return {
            "conversation_id": conversation_id,
            "messages": user_history,
            "message_count": len(user_history)
        }

    except Exception as e:
        logger.error(f"Error retrieving conversation: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to retrieve conversation: {str(e)}"
        )


@router.delete(
    "/conversation/{conversation_id}",
    summary="Clear conversation",
    description="Clear the conversation history for a specific conversation ID"
)
async def clear_conversation(conversation_id: str) -> Dict[str, str]:
    """
    Clear conversation history
    """
    try:
        success = chatbot.clear_conversation(conversation_id)

        if success:
            return {"message": f"Conversation {conversation_id} cleared successfully"}
        else:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Conversation not found"
            )

    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error clearing conversation: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to clear conversation: {str(e)}"
        )


@router.get(
    "/health",
    response_model=HealthResponse,
    summary="Health check",
    description="Check if the chatbot service is healthy and operational"
)
async def health_check() -> HealthResponse:
    """
    Health check endpoint
    """
    return HealthResponse(
        status="healthy",
        service="Carbon Footprint Chatbot API"
    )
