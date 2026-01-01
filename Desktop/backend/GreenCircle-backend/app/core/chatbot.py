"""
Main chatbot logic for carbon footprint reduction
"""
import uuid
from typing import List, Dict, Optional, Any
from datetime import datetime
from loguru import logger

from .openai_client import OpenAIClient


class CarbonFootprintChatbot:
    """Carbon footprint reduction chatbot"""

    def __init__(self):
        self.openai_client = OpenAIClient()
        self.conversations: Dict[str, List[Dict[str, str]]] = {}

        # System prompt for carbon footprint focus (in Turkish)
        self.system_prompt = """
Sen karbon ayak izi azaltma konusunda uzman olan bir çevre danışmanısın. 
Rolün, kullanıcıların çevresel etkilerini anlamalarına ve pratik, uygulanabilir 
tavsiyeler ile bu etkileri azaltmalarına yardımcı olmaktır.

Ana ilkeler:
- Spesifik, uygulanabilir öneriler sun
- Çoğu insan için gerçekçi olan yüksek etkili değişikliklere odaklan
- Önerilen eylemlerin çevresel faydalarını açıkla
- Cesaretlendirici ve destekleyici ol, vaaz verme
- Durumlarını daha iyi anlamak için ilgili sorular sor
- Mümkün olduğunda kabaca karbon tasarrufu tahminleri ver
- Tüm ana alanları kapsa: ulaşım, enerji, gıda, atık ve tüketim

Odaklanma alanları:
1. Ulaşım: Toplu taşıma, yürüyüş, bisiklet, elektrikli araçlar, uçuş azaltma
2. Enerji: Ev verimliliği, yenilenebilir enerji, ısıtma/soğutma optimizasyonu  
3. Gıda: Bitki bazlı beslenme, yerel ürünler, gıda israfı azaltma
4. Atık: Geri dönüşüm, kompost, tüketim azaltma, yeniden kullanım
5. Tüketici tercihleri: Sürdürülebilir ürünler, minimalizm, ikinci el alışveriş

Daima yardımcı, bilgili ve cesaretlendirici bir ton kullan. Türkçe yanıt ver.
"""

    async def process_message(
            self,
            user_message: str,
            conversation_id: Optional[str] = None,
            user_context: Optional[Dict[str, Any]] = None
    ) -> Dict[str, Any]:
        """
        Process user message and generate response

        Args:
            user_message: User's input message
            conversation_id: Optional conversation ID for context
            user_context: Additional user context (location, preferences, etc.)

        Returns:
            Dictionary with response, conversation_id, suggestions, and tips
        """
        try:
            # Generate or use existing conversation ID
            if not conversation_id:
                conversation_id = str(uuid.uuid4())

            logger.info(f"Processing message for conversation {conversation_id}")

            # Get or initialize conversation history
            if conversation_id not in self.conversations:
                self.conversations[conversation_id] = [
                    {"role": "system", "content": self.system_prompt}
                ]

            # Add user context if provided
            context_message = self._build_context_message(user_context)
            if context_message:
                self.conversations[conversation_id].append(context_message)

            # Add user message to conversation
            self.conversations[conversation_id].append({
                "role": "user",
                "content": user_message
            })

            # Generate response
            response = await self.openai_client.generate_response(
                messages=self.conversations[conversation_id]
            )

            # Add assistant response to conversation
            self.conversations[conversation_id].append({
                "role": "assistant",
                "content": response
            })

            # Generate follow-up suggestions
            suggestions = await self.openai_client.generate_suggestions(
                context=f"User asked: {user_message}\nBot responded: {response}"
            )

            # Get relevant carbon reduction tips
            carbon_tips = self._extract_relevant_tips(user_message, response)

            # Keep conversation history manageable (last 20 messages)
            if len(self.conversations[conversation_id]) > 21:  # +1 for system message
                self.conversations[conversation_id] = (
                        [self.conversations[conversation_id][0]] +  # Keep system message
                        self.conversations[conversation_id][-20:]  # Keep last 20 messages
                )

            return {
                "response": response,
                "conversation_id": conversation_id,
                "suggestions": suggestions,
                "carbon_tips": carbon_tips,
                "timestamp": datetime.now().isoformat()
            }

        except Exception as e:
            logger.error(f"Error processing message: {str(e)}")
            raise

    def _build_context_message(self, user_context: Optional[Dict[str, Any]]) -> Optional[Dict[str, str]]:
        """Build context message from user data"""
        if not user_context:
            return None

        context_parts = []

        if "location" in user_context:
            context_parts.append(f"User location: {user_context['location']}")

        if "carbon_footprint" in user_context:
            cf = user_context["carbon_footprint"]
            context_parts.append(f"Current carbon footprint: {cf}")

        if "interests" in user_context:
            interests = ", ".join(user_context["interests"])
            context_parts.append(f"User interests: {interests}")

        if context_parts:
            return {
                "role": "system",
                "content": f"Additional user context: {'. '.join(context_parts)}"
            }

        return None

    def _extract_relevant_tips(self, user_message: str, bot_response: str) -> List[str]:
        """Extract relevant carbon reduction tips based on message content"""
        message_lower = f"{user_message} {bot_response}".lower()

        # Turkish carbon reduction tips by category
        transportation_tips = [
            "Toplu taşımayı tercih edin",
            "Kısa mesafeler için yürüyün veya bisiklet kullanın",
            "Elektrikli veya hibrit araç düşünün",
            "Mümkün olduğunda evden çalışın"
        ]

        energy_tips = [
            "Yenilenebilir enerji kaynaklarına geçin",
            "Evin yalıtımını iyileştirin",
            "Enerji verimli cihazlar kullanın",
            "Termostat ayarlarınızı optimize edin"
        ]

        food_tips = [
            "Et tüketimini, özellikle kırmızı eti azaltın",
            "Yerel ve mevsimlik ürünleri tercih edin",
            "Gıda israfını azaltın",
            "Daha fazla bitki bazlı öğün tüketin"
        ]

        waste_tips = [
            "Azalt, yeniden kullan, geri dönüştür prensibi",
            "Organik atıkları kompost yapın",
            "Az ambalajlı ürünler tercih edin",
            "Yeniden kullanılabilir çanta ve kaplar kullanın"
        ]

        # Determine relevant categories and return tips
        relevant_tips = []

        # Transportation keywords in Turkish
        if any(word in message_lower for word in
               ["araba", "sür", "seyahat", "ulaşım", "uçak", "otobüs", "tren", "bisiklet", "yürü"]):
            relevant_tips.extend(transportation_tips[:2])

        # Energy keywords in Turkish
        if any(word in message_lower for word in ["enerji", "elektrik", "gaz", "ısıtma", "soğutma", "güç", "ev"]):
            relevant_tips.extend(energy_tips[:2])

        # Food keywords in Turkish
        if any(word in message_lower for word in ["yemek", "ye", "et", "vejetaryen", "vegan", "diyet", "pişir"]):
            relevant_tips.extend(food_tips[:2])

        # Waste keywords in Turkish
        if any(word in message_lower for word in ["atık", "çöp", "geri dönüşüm", "kompost", "ambalaj"]):
            relevant_tips.extend(waste_tips[:2])

        # Return unique tips, limited to 4
        return list(dict.fromkeys(relevant_tips))[:4]

    def get_conversation_history(self, conversation_id: str) -> List[Dict[str, str]]:
        """Get conversation history for a given conversation ID"""
        return self.conversations.get(conversation_id, [])

    def clear_conversation(self, conversation_id: str) -> bool:
        """Clear a specific conversation"""
        if conversation_id in self.conversations:
            del self.conversations[conversation_id]
            logger.info(f"Cleared conversation {conversation_id}")
            return True
        return False