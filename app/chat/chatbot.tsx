// components/ChatbotPage.tsx
"use client";
import { Box, Title, Text, Stack, ScrollArea, TextInput, Group, Button, Avatar } from '@mantine/core';
import { useState, useEffect, useRef } from 'react';
import { IoSend, IoLeaf } from "react-icons/io5";
import { memo } from 'react';

// Wrap the component definition in memo()
const ChatbotPage = memo(function ChatbotPage(props: any) {
    console.log("Chatbot re-rendered!"); // Add this to see the fix in action
    const [messages, setMessages] = useState([
        { text: 'Merhaba! Karbon ayak izini azaltmak için sana nasıl yardımcı olabilirim?', sender: 'bot' },
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollAreaRef = useRef<HTMLDivElement>(null);

    const handleSend = () => {
        if (input.trim() === '') return;
        setMessages([...messages, { text: input, sender: 'user' }]);
        setIsTyping(true);
        setInput('');
        
        // Simülasyon: Chatbot yanıtı
        setTimeout(() => {
            sendMessage()
            setIsTyping(false);
        }, 1000);
    };
    const sendMessage = async () => {
        if (!input) return;
        setMessages([...messages, {text: input, sender: 'user'}])
        setIsTyping(true);

        const res = await fetch('http://localhost:8000/api/v1/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: input }),
        });
        const data = await res.json();
        const response = data.response
        setMessages((currentMessages) => [...currentMessages, { text: response , sender: 'bot'}])
        setIsTyping(false)
    };

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (scrollAreaRef.current) {
            const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
            if (scrollContainer) {
                scrollContainer.scrollTop = scrollContainer.scrollHeight;
            }
        }
    }, [messages]);

    return (
        <Box style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
            minHeight: '100vh',
            padding: '20px'
        }}>
            <Box style={{
                maxWidth: '800px',
                margin: '0 auto',
                background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.9) 100%)',
                borderRadius: '20px',
                padding: '30px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(34, 197, 94, 0.1)'
            }}>
                <Title
                    order={2}
                    c="myColor.8"
                    mb="md"
                    ta="center"
                    style={{
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #166534 0%, #22c55e 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}
                >
                    🌱 GreenCircle AI Asistanı
                </Title>
                <Text
                    c="grayTailwind.7"
                    mb="xl"
                    ta="center"
                    size="lg"
                    style={{ fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 400 }}
                >
                    Kişisel raporlarını analiz et ve çevre dostu planlar oluştur.
                </Text>

                <Box style={{
                    height: 400,
                    border: '2px solid rgba(34, 197, 94, 0.2)',
                    borderRadius: '16px',
                    padding: '20px',
                    marginBottom: '20px',
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0.6) 100%)',
                    boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.05)'
                }}>
                    <ScrollArea style={{ height: '100%' }} ref={scrollAreaRef}>
                        <Stack gap="md">
                            {messages.map((msg, index) => (
                                <Group key={index} align="flex-start" wrap="nowrap" justify={msg.sender === 'user' ? 'flex-end' : 'flex-start'}>
                                    {msg.sender === 'bot' && (
                                        <Avatar
                                            color="myColor.6"
                                            radius="xl"
                                            size="md"
                                            style={{
                                                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                                boxShadow: '0 4px 8px rgba(34, 197, 94, 0.3)'
                                            }}
                                        >
                                            <IoLeaf size={20} color="white" />
                                        </Avatar>
                                    )}
                                    <Box style={{
                                        maxWidth: '70%',
                                        padding: '12px 16px',
                                        borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                        background: msg.sender === 'user'
                                            ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                                            : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                                        color: msg.sender === 'user' ? 'white' : '#334155',
                                        boxShadow: msg.sender === 'user'
                                            ? '0 4px 12px rgba(34, 197, 94, 0.3)'
                                            : '0 2px 8px rgba(0,0,0,0.1)',
                                        position: 'relative',
                                        fontFamily: 'Inter, system-ui, sans-serif',
                                        transition: 'all 0.3s ease-in-out'
                                    }}>
                                        <Text size="sm" style={{ lineHeight: 1.5 }}>{msg.text}</Text>
                                        {/* Chat bubble tail */}
                                        <Box style={{
                                            position: 'absolute',
                                            width: 0,
                                            height: 0,
                                            borderStyle: 'solid',
                                            borderWidth: msg.sender === 'user' ? '8px 0 0 8px' : '0 8px 0 0',
                                            borderColor: msg.sender === 'user'
                                                ? 'transparent transparent transparent #16a34a'
                                                : 'transparent #e2e8f0 transparent transparent',
                                            [msg.sender === 'user' ? 'right' : 'left']: '-8px',
                                            bottom: '8px'
                                        }} />
                                    </Box>
                                    {msg.sender === 'user' && (
                                        <Avatar
                                            color="myColor.6"
                                            radius="xl"
                                            size="md"
                                            style={{
                                                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                                boxShadow: '0 4px 8px rgba(34, 197, 94, 0.3)'
                                            }}
                                        >
                                            Sen
                                        </Avatar>
                                    )}
                                </Group>
                            ))}
                            
                            {/* Typing Indicator */}
                            {isTyping && (
                                <Group align="flex-start" wrap="nowrap" justify="flex-start">
                                    <Avatar
                                        color="myColor.6"
                                        radius="xl"
                                        size="md"
                                        style={{
                                            background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                            boxShadow: '0 4px 8px rgba(34, 197, 94, 0.3)'
                                        }}
                                    >
                                        <IoLeaf size={20} color="white" />
                                    </Avatar>
                                    <Box style={{
                                        padding: '12px 16px',
                                        borderRadius: '18px 18px 18px 4px',
                                        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
                                        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                        position: 'relative',
                                        fontFamily: 'Inter, system-ui, sans-serif'
                                    }}>
                                        <Box style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px'
                                        }}>
                                            <Box style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: '#94a3b8',
                                                animation: 'bounce 1.4s ease-in-out infinite both'
                                            }} />
                                            <Box style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: '#94a3b8',
                                                animation: 'bounce 1.4s ease-in-out 0.16s infinite both'
                                            }} />
                                            <Box style={{
                                                width: '8px',
                                                height: '8px',
                                                borderRadius: '50%',
                                                background: '#94a3b8',
                                                animation: 'bounce 1.4s ease-in-out 0.32s infinite both'
                                            }} />
                                        </Box>
                                        {/* Chat bubble tail */}
                                        <Box style={{
                                            position: 'absolute',
                                            width: 0,
                                            height: 0,
                                            borderStyle: 'solid',
                                            borderWidth: '0 8px 0 0',
                                            borderColor: 'transparent #e2e8f0 transparent transparent',
                                            left: '-8px',
                                            bottom: '8px'
                                        }} />
                                    </Box>
                                </Group>
                            )}
                        </Stack>
                    </ScrollArea>
                </Box>

                <Group gap="md">
                    <TextInput
                        style={{ flex: 1 }}
                        placeholder="Mesajını yaz..."
                        value={input}
                        onChange={(event) => setInput(event.currentTarget.value)}
                        onKeyDown={(event) => event.key === 'Enter' && handleSend()}
                        styles={{
                            input: {
                                fontFamily: 'Inter, system-ui, sans-serif',
                                fontSize: '16px',
                                padding: '12px 20px',
                                borderRadius: '25px',
                                border: '2px solid rgba(34, 197, 94, 0.2)',
                                background: 'rgba(255,255,255,0.8)',
                                transition: 'all 0.3s ease',
                                '&:focus': {
                                    borderColor: '#22c55e',
                                    boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)',
                                    transform: 'translateY(-1px)'
                                },
                                '&::placeholder': {
                                    color: '#94a3b8',
                                    fontFamily: 'Inter, system-ui, sans-serif'
                                }
                            }
                        }}
                    />
                    <Button
                        onClick={handleSend}
                        size="lg"
                        radius="xl"
                        styles={{
                            root: {
                                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                                border: 'none',
                                boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                    background: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 6px 20px rgba(34, 197, 94, 0.4)'
                                },
                                '&:active': {
                                    transform: 'translateY(0px)'
                                }
                            }
                        }}
                    >
                        <IoSend size={20} />
                    </Button>
                </Group>
            </Box>

            <style>{`
                @keyframes bounce {
                    0%, 80%, 100% {
                        transform: scale(0);
                    }
                    40% {
                        transform: scale(1);
                    }
                }
            `}</style>
        </Box>
    );
});

export default ChatbotPage;