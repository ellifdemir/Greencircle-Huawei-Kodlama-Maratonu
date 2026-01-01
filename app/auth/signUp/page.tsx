"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Paper, Title, Text, TextInput, PasswordInput, Button, Group, Stack, Anchor, Box, Image } from '@mantine/core';
import Link from 'next/link';

export default function SignUpPage() {
	const router = useRouter();
	const [name, setName] = useState('');
	const [surname, setSurname] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [verifyPassword, setVerifyPassword] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [success, setSuccess] = useState<string | null>(null);

	const onSubmit = async () => {
		setLoading(true);
		setError(null);
		setSuccess(null);
		try {
			const res = await fetch('/api/register', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ name, surname, email, password, verifyPassword }),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Kayıt başarısız');
			setSuccess('Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...');
			setTimeout(() => router.push('/auth/logIn'), 800);
		} catch (e: any) {
			setError(e.message);
		} finally {
			setLoading(false);
		}
	};

	return (
		<Box style={{ 
			background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 50%, rgba(34, 197, 94, 0.05) 100%)', 
			minHeight: '100vh', 
			paddingTop: 40, 
			paddingBottom: 40 
		}}>
			<Container size="xs">
				<Paper shadow="xl" radius="lg" p="3xl" withBorder style={{ border: '1px solid rgba(34, 197, 94, 0.1)' }}>
					<Stack align="center" gap="md">
						<Image 
							src="/greencircletransparent.png" 
							alt="GreenCircle Logo" 
							width={60} 
							height={60}
							style={{ marginBottom: '1rem' }}
						/>
						<Title c="black" order={2} ta="center">Kayıt Ol</Title>
						<Text c="gray.7" ta="center">Hesap oluştur ve GreenCircle'a katıl.</Text>
												<TextInput
													label="Ad"
													placeholder="Adınız"
													value={name}
													onChange={(e) => setName(e.currentTarget.value)}
													required
													styles={{
														label: { color: 'black', fontWeight: 500 },
														input: { 
															color: 'black', 
															border: '1px solid #e5e7eb',
															borderRadius: '8px',
															transition: 'all 0.3s ease',
															minWidth: '300px',
															'::placeholder': { color: '#9ca3af' },
															'&:focus': {
																borderColor: '#22c55e',
																boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)'
															}
														},
													}}
												/>
												<TextInput
													label="Soyad"
													placeholder="Soyadınız"
													value={surname}
													onChange={(e) => setSurname(e.currentTarget.value)}
													required
													styles={{
														label: { color: 'black', fontWeight: 500 },
														input: { 
															color: 'black', 
															border: '1px solid #e5e7eb',
															borderRadius: '8px',
															transition: 'all 0.3s ease',
															minWidth: '300px',
															'::placeholder': { color: '#9ca3af' },
															'&:focus': {
																borderColor: '#22c55e',
																boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)'
															}
														},
													}}
												/>
												<TextInput
													label="E-Posta"
													placeholder="ornek@mail.com"
													value={email}
													onChange={(e) => setEmail(e.currentTarget.value)}
													required
													styles={{
														label: { color: 'black', fontWeight: 500 },
														input: { 
															color: 'black', 
															border: '1px solid #e5e7eb',
															borderRadius: '8px',
															transition: 'all 0.3s ease',
															minWidth: '300px',
															'::placeholder': { color: '#9ca3af' },
															'&:focus': {
																borderColor: '#22c55e',
																boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)'
															}
														},
													}}
												/>
												<PasswordInput
													label="Şifre"
													placeholder="••••••••"
													value={password}
													onChange={(e) => setPassword(e.currentTarget.value)}
													required
													styles={{
														label: { color: 'black', fontWeight: 500 },
														input: { 
															color: 'black', 
															border: '1px solid #e5e7eb',
															borderRadius: '8px',
															transition: 'all 0.3s ease',
															minWidth: '300px',
															'::placeholder': { color: '#9ca3af' },
															'&:focus': {
																borderColor: '#22c55e',
																boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)'
															}
														},
														visibilityToggle: {
															color: '#22c55e',
															'&:hover': {
																color: '#16a34a'
															}
														}
													}}
												/>
												<PasswordInput
													label="Şifre (Tekrar)"
													placeholder="••••••••"
													value={verifyPassword}
													onChange={(e) => setVerifyPassword(e.currentTarget.value)}
													required
													styles={{
														label: { color: 'black', fontWeight: 500 },
														input: { 
															color: 'black', 
															border: '1px solid #e5e7eb',
															borderRadius: '8px',
															transition: 'all 0.3s ease',
															minWidth: '300px',
															'::placeholder': { color: '#9ca3af' },
															'&:focus': {
																borderColor: '#22c55e',
																boxShadow: '0 0 0 3px rgba(34, 197, 94, 0.1)'
															}
														},
														visibilityToggle: {
															color: '#22c55e',
															'&:hover': {
																color: '#16a34a'
															}
														}
													}}
												/>
						{error && <Text c="red" size="sm" ta="center" style={{ marginTop: '8px' }}>{error}</Text>}
						{success && <Text c="green" size="sm" ta="center" style={{ marginTop: '8px' }}>{success}</Text>}
						<Group justify="space-between" mt="lg" align="center" style={{ marginBottom: '1rem' }}>
							<Anchor 
								component={Link} 
								href="/auth/logIn" 
								c="myColor.6" 
								style={{ 
									textDecoration: 'none',
									fontWeight: 500,
									transition: 'all 0.3s ease',
									'&:hover': {
										textDecoration: 'underline',
										color: '#16a34a'
									}
								}}
							>
								Zaten hesabın var mı? Giriş yap
							</Anchor>
							<Button 
								onClick={onSubmit} 
								loading={loading} 
								color="myColor.6"
								size="md"
								style={{
									background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
									boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
									border: 'none',
									fontWeight: 600,
									padding: '12px 24px',
									transition: 'all 0.3s ease',
									'&:hover': {
										transform: 'translateY(-2px)',
										boxShadow: '0 6px 20px rgba(34, 197, 94, 0.4)'
									}
								}}
							>
								Kayıt Ol
							</Button>
						</Group>
					</Stack>
				</Paper>
			</Container>
		</Box>
	);
}
