"use client";
import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Paper, Title, Text, Button, Stack, Group, Box, Tabs } from '@mantine/core';
import { IoCalculator, IoChatbubbleEllipses, IoPerson } from 'react-icons/io5';
import CarbonCalculator from '../form/CarbonCalculator';
import ChatbotPage from "@/app/chat/chatbot";
import ProfileCommunityPage from '../profileCommunity/profileCommunity';



type User = { name: string; surname: string; email: string };

// Define the style object ONCE, outside the component.
const tabStyle = {
	fontWeight: 600,
	padding: '12px 24px',
	borderRadius: '8px 8px 0 0',
	transition: 'all 0.3s ease',
	'&:hover': {
		backgroundColor: 'rgba(34, 197, 94, 0.05)'
	}
};

export default function HomePage() {
	const router = useRouter();
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {
		try {
			const raw = localStorage.getItem('gc_user');
			if (raw) {
				setUser(JSON.parse(raw));
			} else {
				router.replace('/auth/logIn');
			}
		} catch {
			router.replace('/auth/logIn');
		}
	}, []); // Only run once on component mount

	const logout = useCallback(() => {
		localStorage.removeItem('gc_user');
		router.replace('/auth/logIn');
	}, [router]);

	if (!user) return null;

	return (
		<Box style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)', minHeight: '100vh', paddingTop: 40, paddingBottom: 40 }}>
			<Container fluid>
				<Box 
					style={{
						background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)',
						borderRadius: '16px',
						padding: '2rem',
						marginBottom: '2rem',
						border: '1px solid rgba(34, 197, 94, 0.1)'
					}}
				>
					<Stack align="center">
						<Title order={2} c="black">Hoş geldin, {user.name} {user.surname}! 🎉</Title>
						<Text c="gray.7">E-posta: {user.email}</Text>
						<Group mt="md">
							<Button variant="outline" onClick={logout} color="myColor.6">Çıkış Yap</Button>
						</Group>
					</Stack>
				</Box>
				<Tabs defaultValue="hesaplama" mt="xl">
					<Tabs.List style={{ borderBottom: '2px solid #e5e7eb', backgroundColor: 'white', borderRadius: '12px 12px 0 0', padding: '0 8px' }}>
						<Tabs.Tab 
							c="black" 
							value="hesaplama"
							leftSection={<IoCalculator size={18} />}
							style={tabStyle}
						>
							Hesaplama
						</Tabs.Tab>
						<Tabs.Tab 
							c="black" 
							value="chatbot"
							leftSection={<IoChatbubbleEllipses size={18} />}
							style={tabStyle}
						>
							Chatbot
						</Tabs.Tab>
						<Tabs.Tab 
							c="black" 
							value="profil"
							leftSection={<IoPerson size={18} />}
							style={tabStyle}
						>
							Profil & Topluluk
						</Tabs.Tab>
					</Tabs.List>
					<Tabs.Panel value="hesaplama" pt="md">
						{/* Simply render the self-contained calculator */}
						<CarbonCalculator />
					</Tabs.Panel>
					<Tabs.Panel value="chatbot" pt="md">
                        <ChatbotPage> </ChatbotPage>
					</Tabs.Panel>
					<Tabs.Panel value="profil" pt="md">
						<ProfileCommunityPage> </ProfileCommunityPage>
					</Tabs.Panel>
				</Tabs>
			</Container>
		</Box>
	);
}
