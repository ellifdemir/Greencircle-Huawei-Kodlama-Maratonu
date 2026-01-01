"use client";
import { useRef, useState, useEffect } from "react";
import {
  Button,
  Container,
  Text,
  Title,
  Badge,
  Card,
  Group,
  Stack,
  SimpleGrid,
  Box,
  ThemeIcon,
  Divider,
  useMantineTheme,
  AppShell,
  Burger,
  Grid,
  Avatar,
  Paper,
  List,
  Image,
  Anchor,
  
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { useRouter } from 'next/navigation';
import {
  FaLeaf,
  FaUsers,
  FaTrophy,
  FaChartLine,
  FaBullseye,
  FaHandsHelping,
  FaTwitter,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";


export default function LandingPage() {
  const theme = useMantineTheme();
  const router = useRouter();
  const [opened, { toggle }] = useDisclosure(false);

  const featuresRef = useRef<HTMLDivElement | null>(null);
  const howItWorksRef = useRef<HTMLDivElement | null>(null);
  const communityRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  const scrollTo = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!ctaRef.current) return;
    const el = ctaRef.current;
    // Web Animations API pulse (box-shadow expansion)
    const animation = el.animate(
      [
        { boxShadow: "0 0 0 0 rgba(16,185,129,0.7)" },
        { boxShadow: "0 0 0 10px rgba(16,185,129,0)" },
        { boxShadow: "0 0 0 0 rgba(16,185,129,0.7)" },
      ],
      { duration: 2000, iterations: Infinity }
    );
    return () => animation.cancel();
  }, []);

  const features = [
    {
      icon: FaLeaf,
      title: "Karbon Ayak İzi Hesaplama",
      description:
        "Günlük alışkanlıklarını gir, anında kişisel karbon ayak izi raporunu gör.",
    },
    {
      icon: FaHandsHelping,
      title: "Yapay Zeka Önerileri",
      description:
        "Chatbot, emisyonlarını azaltman için hedefe uygun, uygulanabilir öneriler sunar.",
    },
    {
      icon: FaTrophy,
      title: "Görevler ve Rozetler",
      description:
        "Haftalık görevlerle ilerle, başarılarını rozetlerle topla ve görünür ol.",
    },
    {
      icon: FaUsers,
      title: "Topluluk ve Sıralama",
      description:
        "Top 10 düşük karbon ayak izine sahip kullanıcılar arasında yerini al.",
    },
    {
      icon: FaBullseye,
      title: "Kişisel Planlar",
      description:
        "Hedeflerine göre kişiselleştirilmiş planlar oluştur ve sürdürülebilir yaşa.",
    },
    {
      icon: FaChartLine,
      title: "Şeffaf İlerleme",
      description:
        "Zaman içindeki ilerlemeni takip et, küçük adımlarla büyük fark yarat.",
    },
  ];

  const topUsers = [
    { name: "Ayşe Yılmaz", score: "1.2 ton CO2e/yıl", medal: "🥇", title: "Eco Master" },
    { name: "Mehmet Öztürk", score: "1.5 ton CO2e/yıl", medal: "🥈", title: "Eco Hero" },
    { name: "Elif Kaya", score: "1.8 ton CO2e/yıl", medal: "🥉", title: "Eco Starter" },
  ];

  const handleStartClick = () => {
    // Navigate to the registration page
    router.push('/auth/signUp');
  };

  const handleDemoClick = () => {
    alert(
      "📊 Demo videosu yakında hazır olacak! E-posta adresini bırak, hazır olduğunda sana haber verelim."
    );
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 300,
        breakpoint: "sm",
        collapsed: { desktop: true, mobile: !opened },
      }}
      padding={0}
    >
  <AppShell.Header style={{ backgroundColor: 'transparent', boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
        <Box style={{ width: '100%', backgroundColor: theme.white }}>
          <Container size="xl" style={{ height: "100%" }}>
            <Group justify="space-between" style={{ height: "100%" }}>
            <Group>
              <Image src="/greencircleblacktransparent.png" alt="GreenCircle" w={32} h={32} radius="xl" />
              <Title order={3} c="grayTailwind.9">
                GreenCircle
              </Title>
            </Group>
            <Group visibleFrom="sm">
              <Button
                variant="subtle"
                c="grayTailwind.9"
                onClick={() => scrollTo(featuresRef)}
              >
                Özellikler
              </Button>
              <Button
                variant="subtle"
                c="grayTailwind.9"
                onClick={() => scrollTo(howItWorksRef)}
              >
                Nasıl Çalışır
              </Button>
              <Button
                variant="subtle"
                c="grayTailwind.9"
                onClick={() => scrollTo(communityRef)}
              >
                Topluluk
              </Button>
            </Group>
            <Button
              onClick={handleStartClick}
              ref={ctaRef}
              color="myColor.6"
            >
              Hemen Başla
            </Button>
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
          </Group>
          </Container>
        </Box>
      </AppShell.Header>

      <AppShell.Navbar py="md" px={4}>
        <Stack>
          <Button
            variant="subtle"
            c="grayTailwind.9"
            onClick={() => {
              scrollTo(featuresRef);
              toggle();
            }}
          >
            Özellikler
          </Button>
          <Button
            variant="subtle"
            c="grayTailwind.9"
            onClick={() => {
              scrollTo(howItWorksRef);
              toggle();
            }}
          >
            Nasıl Çalışır
          </Button>
          <Button
            variant="subtle"
            c="grayTailwind.9"
            onClick={() => {
              scrollTo(communityRef);
              toggle();
            }}
          >
            Topluluk
          </Button>
          <Button onClick={handleStartClick} color="myColor.6">
            Hemen Başla
          </Button>
        </Stack>
      </AppShell.Navbar>

  <AppShell.Main style={{ backgroundColor: theme.colors.grayTailwind[0] }}>
        <Container size="xl" pt={80} pb={40}>
          <Grid gutter={40} align="center">
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <Stack align="center" ta={{ base: "center", lg: "left" }}>
                <Badge color="myColor.6" size="lg">
                  Sürdürülebilir Bir Gelecek İçin
                </Badge>
                <Title order={1} ta="center" fz={{ base: 40, sm: 50 }} c="grayTailwind.9">
                  Karbon Ayak İzini Azalt, Gezegeni Koru
                </Title>
                <Text c="grayTailwind.7" ta="center" size="xl">
                  GreenCircle ile çevresel etkini ölç, kişisel hedefler belirle
                  ve toplulukla birlikte daha yeşil bir dünya için harekete geç.
                </Text>
                <Group mt="md">
                  <Button
                    size="lg"
                    radius="xl"
                    onClick={handleStartClick}
                    color="myColor.6"
                  >
                    Karbon İzimi Hesapla
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    radius="xl"
                    onClick={handleDemoClick}
                    color="myColor.6"
                  >
                    Demo İzle
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 6 }}>
              <Group justify="center">
                {/* Nested concentric circles to match original hero visuals */}
                <Box pos="relative" w={340} h={340} style={{ filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.1))" }}>
                  <Box
                    w={340}
                    h={340}
                    style={{
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      w={260}
                      h={260}
                      style={{
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, rgba(16,185,129,0.15) 0%, rgba(5,150,105,0.15) 100%)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Box
                        w={200}
                        h={200}
                        style={{
                          borderRadius: "50%",
                          background: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                        }}
                      >
                        <Stack align="center" gap={0}>
                          <Badge color="myColor.6" size="lg" radius="xl" style={{ position: "absolute", top: -22 }}>
                            Eco Hero
                          </Badge>
                          <Text fz={60} fw={700} c="emeraldTailwind.7">
                            2.1
                          </Text>
                          <Text c="grayTailwind.5">ton CO₂/yıl</Text>
                        </Stack>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              </Group>
            </Grid.Col>
          </Grid>
        </Container>

        <Box ref={featuresRef} py={80} bg="grayTailwind.0">
          <Container size="xl">
            <Stack align="center" mb={50}>
              <Title order={2} ta="center" c="grayTailwind.9">
                Gezegen İçin Güçlü Özellikler
              </Title>
              <Text c="grayTailwind.6" ta="center" size="xl" maw={700}>
                GreenCircle, sürdürülebilirlik yolculuğunda sana rehberlik
                edecek ve motive edecek araçlar sunar.
              </Text>
            </Stack>
            <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="xl">
              {features.map((feature, index) => (
                <Card
                  key={index}
                  shadow="sm"
                  padding="lg"
                  radius="md"
                  withBorder
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    transition: "all 0.3s ease",
                    transform: hoveredIndex === index ? "translateY(-8px)" : undefined,
                    boxShadow: hoveredIndex === index ? "0 20px 40px rgba(0,0,0,0.1)" : undefined,
                  }}
                >
                  <ThemeIcon
                    variant="light"
                    color="myColor.6"
                    size={40}
                    radius={40}
                  >
                    <feature.icon size={20} />
                  </ThemeIcon>
                  <Title order={3} mt="md" c="grayTailwind.9">
                    {feature.title}
                  </Title>
                  <Text mt="sm" c="grayTailwind.7">
                    {feature.description}
                  </Text>
                </Card>
              ))}
            </SimpleGrid>
          </Container>
        </Box>

        <Box ref={howItWorksRef} py={80} bg="grayTailwind.0">
          <Container size="xl">
            <Stack align="center" mb={50}>
              <Title order={2} ta="center" c="grayTailwind.9">
                Nasıl Çalışır?
              </Title>
              <Text c="grayTailwind.6" ta="center" size="xl">
                3 basit adımda pozitif değişim yarat.
              </Text>
            </Stack>
            <Grid gutter="xl">
              <Grid.Col span={{ base: 12, lg: 4 }}>
                <Stack align="center">
                  <ThemeIcon
                    variant="filled"
                    color="myColor.6"
                    size={60}
                    radius={60}
                  >
                    <Text fz={30} fw={700}>
                      1
                    </Text>
                  </ThemeIcon>
                  <Title order={3} ta="center" c="grayTailwind.9">
                    Hesapla
                  </Title>
                  <Text ta="center" c="grayTailwind.7">
                    Yaşam tarzı alışkanlıklarını analiz ederek karbon ayak izini
                    hesapla.
                  </Text>
                </Stack>
              </Grid.Col>
              <Grid.Col span={{ base: 12, lg: 4 }}>
                <Stack align="center">
                  <ThemeIcon
                    variant="filled"
                    color="myColor.6"
                    size={60}
                    radius={60}
                  >
                    <Text fz={30} fw={700}>
                      2
                    </Text>
                  </ThemeIcon>
                  <Title order={3} ta="center" c="grayTailwind.9">
                    Harekete Geç
                  </Title>
                  <Text ta="center" c="grayTailwind.7">
                    Kişiselleştirilmiş görevler ve yapay zeka önerileriyle
                    emisyonlarını azalt.
                  </Text>
                </Stack>
              </Grid.Col>
              <Grid.Col span={{ base: 12, lg: 4 }}>
                <Stack align="center">
                  <ThemeIcon
                    variant="filled"
                    color="myColor.6"
                    size={60}
                    radius={60}
                  >
                    <Text fz={30} fw={700}>
                      3
                    </Text>
                  </ThemeIcon>
                  <Title order={3} ta="center" c="grayTailwind.9">
                    İlham Ver
                  </Title>
                  <Text ta="center" c="grayTailwind.7">
                    Başarılarını toplulukla paylaş, liderlik tablosunda yüksel ve
                    başkalarına ilham ol.
                  </Text>
                </Stack>
              </Grid.Col>
            </Grid>
          </Container>
        </Box>

        <Box ref={communityRef} py={80} bg={theme.white}>
          <Container size="xl">
            <Grid gutter={40} align="center">
              <Grid.Col span={{ base: 12, lg: 6 }}>
                <Stack>
                  <Title order={2} c="grayTailwind.9">Topluluğa Katıl, Fark Yarat</Title>
                  <Text c="grayTailwind.9" size="lg">
                    GreenCircle sadece bir uygulama değil, aynı zamanda ortak bir
                    amaç için bir araya gelen bilinçli bireylerden oluşan bir
                    topluluktur.
                  </Text>
                  <List
                    spacing="xs"
                    size="sm"
                    center
                    icon={
                      <ThemeIcon color="myColor.6" size={24} radius="xl">
                        <FaLeaf size={14} />
                      </ThemeIcon>
                    }
                  >
                    <List.Item>
                      <Text c="grayTailwind.9">
                        <b>Liderlik Tablosu:</b> En düşük karbon ayak izine sahip
                        kullanıcılarla yarış ve ilk 10'a gir.
                      </Text>
                    </List.Item>
                    <List.Item>
                      <Text c="grayTailwind.9">
                        <b>Rozetler ve Başarılar:</b> Çevresel hedeflerine
                        ulaştıkça özel rozetler kazan.
                      </Text>
                    </List.Item>
                    <List.Item>
                      <Text c="grayTailwind.9">
                        <b>Paylaş ve İlham Ver:</b> İlerlemeni sosyal medyada
                        paylaşarak arkadaşlarını da teşvik et.
                      </Text>
                    </List.Item>
                  </List>
                </Stack>
              </Grid.Col>
              <Grid.Col span={{ base: 12, lg: 6 }}>
                <Paper shadow="xl" p="xl" radius="md" withBorder>
                  <Title order={3} ta="center" mb="md" c="grayTailwind.9">
                    🏆 Top 3 Çevre Kahramanı
                  </Title>
                  <Stack>
                    {topUsers.map((user, index) => (
                      <Group key={index} justify="space-between">
                        <Group>
                          <Avatar color="myColor.6" radius="xl">{user.medal}</Avatar>
                          <Stack gap={0}>
                            <Text fw={600} c="#111827">{user.name}</Text>
                            <Badge size="sm" variant="light" color="myColor.6" w="fit-content">{user.title}</Badge>
                          </Stack>
                        </Group>
                        <Badge color="myColor.6" variant="light">
                          {user.score}
                        </Badge>
                      </Group>
                    ))}
                  </Stack>
                </Paper>
              </Grid.Col>
            </Grid>
          </Container>
        </Box>

        <Box
          py={80}
          style={{
            width: '100%',
            // Tailwind gradient: emeraldTailwind[5] -> [6] -> [7]
            background: `linear-gradient(135deg, ${theme.colors.emeraldTailwind[5]} 0%, ${theme.colors.emeraldTailwind[6]} 50%, ${theme.colors.emeraldTailwind[7]} 100%)`,
          }}
        >
          <Container size="xl">
            <Stack align="center">
              <Title order={2} ta="center" c="white">
                Gezegen İçin Harekete Geç! 🌍
              </Title>
              <Text c="emeraldTailwind.1" ta="center" size="xl" maw={700}>
                Karbon ayak izini azaltmak için ilk adımı at. GreenCircle
                topluluğuna katıl ve sürdürülebilir bir gelecek inşa et.
              </Text>
              <Group mt="md">
                <Button
                  size="lg"
                  radius="xl"
                  color="white"
                  c="emeraldTailwind.6"
                  onClick={handleStartClick}
                >
                  Ücretsiz Başla
                </Button>
                <Button
                  variant="outline"
                  color="white"
                  size="lg"
                  radius="xl"
                  onClick={handleDemoClick}
                >
                  Daha Fazla Bilgi
                </Button>
              </Group>
              <Text c="emeraldTailwind.2" mt="sm">
                ✨ Ücretsiz hesap oluştur • Kredi kartı gerektirmez • Anında
                başla
              </Text>
            </Stack>
          </Container>
        </Box>

        <Box
          component="footer"
          py={40}
          style={{ width: '100%', backgroundColor: theme.colors.grayTailwind[9], color: theme.colors.grayTailwind[4], borderTop: `1px solid ${theme.colors.grayTailwind[8]}` }}
        >
          <Container size="xl">
            <Grid gutter="xl">
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Group>
                  <Image src="/greencircleblacktransparent.png" alt="GreenCircle" w={32} h={32} radius="xl" />
                  <Title order={4} c="white">GreenCircle</Title>
                </Group>
                <Text size="sm" c="grayTailwind.4" mt="sm">
                  Sürdürülebilir bir gelecek için.
                </Text>
              </Grid.Col>
              <Grid.Col span={{ base: 6, md: 3 }}>
                <Title order={5} c="white">Platform</Title>
                <Stack gap="xs" mt="sm">
                  <Anchor href="#features" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    Özellikler
                  </Anchor>
                  <Anchor href="#how-it-works" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    Nasıl Çalışır
                  </Anchor>
                  <Anchor href="#community" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    Topluluk
                  </Anchor>
                </Stack>
              </Grid.Col>
              <Grid.Col span={{ base: 6, md: 3 }}>
                <Title order={5} c="white">Destek</Title>
                <Stack gap="xs" mt="sm">
                  <Anchor href="#" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    SSS
                  </Anchor>
                  <Anchor href="#" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    İletişim
                  </Anchor>
                  <Anchor href="#" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    Gizlilik Politikası
                  </Anchor>
                  <Anchor href="#" underline="hover" styles={{ root: { color: theme.colors.grayTailwind[4], textDecoration: 'none', transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    Kullanım Şartları
                  </Anchor>
                </Stack>
              </Grid.Col>
              <Grid.Col span={{ base: 12, md: 3 }}>
                <Title order={5} c="white">Sosyal Medya</Title>
                <Group mt="sm" gap="md" c="#9CA3AF">
                  <Anchor href="https://twitter.com" target="_blank" rel="noopener noreferrer" styles={{ root: { color: theme.colors.grayTailwind[4], transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    <FaTwitter />
                  </Anchor>
                  <Anchor href="https://facebook.com" target="_blank" rel="noopener noreferrer" styles={{ root: { color: theme.colors.grayTailwind[4], transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    <FaFacebook />
                  </Anchor>
                  <Anchor href="https://instagram.com" target="_blank" rel="noopener noreferrer" styles={{ root: { color: theme.colors.grayTailwind[4], transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    <FaInstagram />
                  </Anchor>
                  <Anchor href="https://linkedin.com" target="_blank" rel="noopener noreferrer" styles={{ root: { color: theme.colors.grayTailwind[4], transition: 'color 150ms', '&:hover': { color: theme.white } } }}>
                    <FaLinkedin />
                  </Anchor>
                </Group>
              </Grid.Col>
            </Grid>
            <Divider my="xl" color="grayTailwind.8" />
            <Text ta="center" size="sm" c="grayTailwind.4">
              © 2024 GreenCircle. Tüm hakları saklıdır. 🌱
            </Text>
          </Container>
        </Box>
      </AppShell.Main>
    </AppShell>
  );
}
