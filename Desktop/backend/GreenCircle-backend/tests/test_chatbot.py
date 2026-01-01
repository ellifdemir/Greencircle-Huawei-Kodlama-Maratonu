"""
Unit tests for the carbon footprint chatbot
"""
import pytest
import asyncio
from unittest.mock import Mock, patch, AsyncMock

from app.core.chatbot import CarbonFootprintChatbot
from app.core.carbon_calculator import CarbonCalculator
from app.utils.helpers import sanitize_input, extract_numbers, categorize_carbon_activity


class TestCarbonCalculator:
    """Test carbon footprint calculations"""

    def test_transportation_emissions(self):
        """Test transportation emission calculations"""
        calc = CarbonCalculator()

        # Test car emissions
        emissions = calc.calculate_transportation_emissions(100, "car_gasoline")
        assert emissions == 21.0  # 100 km * 0.21 kg/km

        # Test electric car
        emissions = calc.calculate_transportation_emissions(100, "car_electric")
        assert emissions == 5.0  # 100 km * 0.05 kg/km

        # Test walking (should be 0)
        emissions = calc.calculate_transportation_emissions(5, "walking")
        assert emissions == 0.0

    def test_energy_emissions(self):
        """Test energy emission calculations"""
        calc = CarbonCalculator()

        # Test grid electricity
        emissions = calc.calculate_energy_emissions(100, "electricity_grid")
        assert emissions == 50.0  # 100 kWh * 0.5 kg/kWh

        # Test renewable energy
        emissions = calc.calculate_energy_emissions(100, "renewable")
        assert emissions == 2.0  # 100 kWh * 0.02 kg/kWh

    def test_food_emissions(self):
        """Test food emission calculations"""
        calc = CarbonCalculator()

        # Test beef (high emissions)
        emissions = calc.calculate_food_emissions(1, "beef")
        assert emissions == 60.0

        # Test vegetables (low emissions)
        emissions = calc.calculate_food_emissions(1, "vegetables")
        assert emissions == 2.0

    def test_total_footprint(self):
        """Test total footprint calculation"""
        calc = CarbonCalculator()

        result = calc.calculate_total_footprint(
            transportation=100,
            energy=50,
            food=200,
            waste=25
        )

        assert result["total"] == 375
        assert result["transportation"] == 100
        assert result["energy"] == 50
        assert result["food"] == 200
        assert result["waste"] == 25

    def test_reduction_tips(self):
        """Test carbon reduction tips"""
        calc = CarbonCalculator()

        tips = calc.get_reduction_tips("transportation", 100)
        assert len(tips) > 0
        assert any("public transportation" in tip.lower() for tip in tips)


class TestHelpers:
    """Test helper functions"""

    def test_sanitize_input(self):
        """Test input sanitization"""
        # Test normal input
        result = sanitize_input("Hello world")
        assert result == "Hello world"

        # Test input with extra whitespace
        result = sanitize_input("  Hello   world  ")
        assert result == "Hello world"

        # Test input with harmful characters
        result = sanitize_input("Hello <script>alert('xss')</script>")
        assert "<script>" not in result
        assert "alert" in result  # Content preserved, tags removed

    def test_extract_numbers(self):
        """Test number extraction from text"""
        result = extract_numbers("I drive 50.5 km daily and use 120 kWh monthly")
        assert 50.5 in result
        assert 120.0 in result
        assert len(result) == 2

    def test_categorize_carbon_activity(self):
        """Test activity categorization"""
        assert categorize_carbon_activity("I drive to work daily") == "transportation"
        assert categorize_carbon_activity("My electricity bill is high") == "energy"
        assert categorize_carbon_activity("I eat meat every day") == "food"
        assert categorize_carbon_activity("I need to recycle more") == "waste"
        assert categorize_carbon_activity("Hello there") is None


@pytest.mark.asyncio
class TestChatbot:
    """Test chatbot functionality"""

    @patch('app.core.chatbot.OpenAIClient')
    async def test_process_message(self, mock_openai_client):
        """Test message processing"""
        # Mock OpenAI client
        mock_client_instance = Mock()
        mock_client_instance.generate_response = AsyncMock(
            return_value="Here are some tips to reduce your carbon footprint...")
        mock_client_instance.generate_suggestions = AsyncMock(
            return_value=["Tell me about electric cars", "How can I save energy at home?"])
        mock_openai_client.return_value = mock_client_instance

        # Create chatbot
        chatbot = CarbonFootprintChatbot()

        # Test message processing
        result = await chatbot.process_message("How can I reduce my carbon footprint?")

        assert "response" in result
        assert "conversation_id" in result
        assert "suggestions" in result
        assert "carbon_tips" in result
        assert len(result["suggestions"]) > 0

    @patch('app.core.chatbot.OpenAIClient')
    async def test_conversation_context(self, mock_openai_client):
        """Test conversation context maintenance"""
        # Mock OpenAI client
        mock_client_instance = Mock()
        mock_client_instance.generate_response = AsyncMock(return_value="Response")
        mock_client_instance.generate_suggestions = AsyncMock(return_value=[])
        mock_openai_client.return_value = mock_client_instance

        chatbot = CarbonFootprintChatbot()

        # Send first message
        result1 = await chatbot.process_message("Hello")
        conversation_id = result1["conversation_id"]

        # Send second message with same conversation ID
        result2 = await chatbot.process_message("Tell me about cars", conversation_id)

        # Check that conversation ID is maintained
        assert result2["conversation_id"] == conversation_id

        # Check conversation history
        history = chatbot.get_conversation_history(conversation_id)
        user_messages = [msg for msg in history if msg["role"] == "user"]
        assert len(user_messages) == 2
        assert user_messages[0]["content"] == "Hello"
        assert user_messages[1]["content"] == "Tell me about cars"


# Integration test (requires real OpenAI API key)
@pytest.mark.integration
@pytest.mark.asyncio
class TestIntegration:
    """Integration tests (require API key)"""

    async def test_real_conversation(self):
        """Test real conversation with OpenAI (requires API key in environment)"""
        import os
        if not os.getenv("OPENAI_API_KEY"):
            pytest.skip("No OpenAI API key provided")

        chatbot = CarbonFootprintChatbot()

        result = await chatbot.process_message("What's the best way to reduce transportation emissions?")

        assert len(result["response"]) > 0
        assert "transportation" in result["response"].lower() or "transport" in result["response"].lower()


if __name__ == "__main__":
    # Run tests
    pytest.main([__file__, "-v"])