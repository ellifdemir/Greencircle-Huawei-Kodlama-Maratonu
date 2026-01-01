"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Container, Paper, Title, Text, TextInput, PasswordInput, Button, Group, Stack, Anchor, Box, Image } from '@mantine/core';
import { useForm } from '@mantine/form';
import Link from 'next/link';

export default function LogInPage() {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const form = useForm({
		initialValues: {
			email: '',
			password: '',
		},
		validate: {
			email: (value) => {
				if (!value) return 'E-posta adresi gerekli';
				if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Geçerli bir e-posta adresi girin';
				return null;
			},
			password: (value) => {
				if (!value) return 'Şifre gerekli';
				if (value.length < 6) return 'Şifre en az 6 karakter olmalı';
				return null;
			},
		},
	});

	const onSubmit = async (values: { email: string; password: string }) => {
		setLoading(true);
		setError(null);
		try {
			const res = await fetch('/api/login', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(values),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.error || 'Giriş başarısız');
			// store user in localStorage
			localStorage.setItem('gc_user', JSON.stringify(data.user));
			router.push('/home');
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
				<Paper shadow="lg" radius="lg" p="3xl" withBorder style={{ border: '1px solid rgba(34, 197, 94, 0.1)' }}>
					<form onSubmit={form.onSubmit(onSubmit)}>
						<Stack align="center" gap="md" style={{marginBottom: '1rem',paddingTop:'2rem'}}>
							<Image 
								src="/greencircletransparent.png" 
								alt="GreenCircle Logo" 
								width={60} 
								height={60}
							/>
							<Title c="black" order={2} ta="center">Giriş Yap</Title>
							<Text c="gray.7" ta="center">Hesabınla oturum aç.</Text>
												<TextInput
													label="E-Posta"
													placeholder="ornek@mail.com"
													{...form.getInputProps('email')}
													required
													onKeyDown={(e) => {
														if (e.key === 'Enter') {
															e.preventDefault();
															form.onSubmit(onSubmit)();
														}
													}}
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
													{...form.getInputProps('password')}
													required
													onKeyDown={(e) => {
														if (e.key === 'Enter') {
															e.preventDefault();
															form.onSubmit(onSubmit)();
														}
													}}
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
							<Group justify="space-between" mt="lg" align="center" style={{ marginBottom: '1rem' }}>
								<Anchor 
									component={Link} 
									href="/auth/signUp" 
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
									Hesabın yok mu? Kayıt ol
								</Anchor>
								<Button 
									type="submit"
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
									Giriş Yap
								</Button>
							</Group>
						</Stack>
					</form>
				</Paper>
			</Container>
		</Box>
	);
}
