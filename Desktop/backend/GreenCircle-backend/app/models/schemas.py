"""
Pydantic models for request/response schemas
"""
from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class ChatMessage(BaseModel):
    """Single chat message"""
    role: str = Field(..., description="Message role: 'user' or 'assistant'")
    content: str = Field(..., description="Message content")
    timestamp: Optional[str] = Field(None, description="Message timestamp")

class ChatRequest(BaseModel):
    """Chat request model"""
    message: str = Field(..., min_length=1, max_length=1000, description="User message")
    conversation_id: Optional[str] = Field(None, description="Optional conversation ID for context")
    user_context: Optional[Dict[str, Any]] = Field(None, description="Additional user context")

class ChatResponse(BaseModel):
    """Chat response model"""
    response: str = Field(..., description="Chatbot response")
    conversation_id: str = Field(..., description="Conversation ID")
    suggestions: Optional[List[str]] = Field(None, description="Follow-up suggestions")
    carbon_tips: Optional[List[str]] = Field(None, description="Carbon reduction tips")

class ErrorResponse(BaseModel):
    """Error response model"""
    error: str = Field(..., description="Error message")
    detail: Optional[str] = Field(None, description="Detailed error information")
    code: Optional[int] = Field(None, description="Error code")

class HealthResponse(BaseModel):
    """Health check response"""
    status: str = Field(..., description="Service status")
    service: str = Field(..., description="Service name")
    timestamp: Optional[str] = Field(None, description="Check timestamp")