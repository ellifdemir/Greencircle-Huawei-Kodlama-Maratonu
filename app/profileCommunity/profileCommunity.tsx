// components/ProfileCommunityPage.tsx
"use client";
import { Box, Title, Text, Stack, Group, Avatar, Paper, Divider, Badge, SimpleGrid, Tooltip } from '@mantine/core';
import { IoLeaf, IoTrophy, IoPeople, IoRibbon } from 'react-icons/io5';
import { useState, useEffect, memo } from 'react';

const topUsers = [
  { name: 'Ayşe K.', carbon: 1.2, rank: '🥇', title: 'Eco Master' },
  { name: 'Mehmet A.', carbon: 1.4, rank: '🥈', title: 'Eco Hero' },
  { name: 'Zeynep S.', carbon: 1.6, rank: '🥉', title: 'Eco Champion' },
];

const ProfileCommunityPage = memo(function ProfileCommunityPage(props: any) {
  console.log("Profile page re-rendered!");
  const [user, setUser] = useState({
    name: 'Kullanıcı Adı',
    email: 'kullanici@example.com',
    bio: 'Sürdürülebilir bir yaşam için her gün küçük adımlar atan bir çevre dostu.',
    carbonFootprint: '2.1 ton CO₂/yıl',
  });

  const [badges, setBadges] = useState<any[]>([]);

  // Kullanıcı bilgilerini yükle
  useEffect(() => {
    const savedUser = localStorage.getItem('userProfile');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(prevUser => ({
          ...prevUser,
          ...parsedUser,
        }));
      } catch (error) {
        console.error('Error parsing user data from localStorage:', error);
      }
    }
  }, []);

  // Kullanıcı bilgilerini kaydet
  useEffect(() => {
    localStorage.setItem('userProfile', JSON.stringify(user));
  }, [user]);

  // Form sonuçlarına göre rozetleri hesapla
useEffect(() => {
  const saved = localStorage.getItem("carbonResults");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);

      const unlocked = {
        greenStart: parsed.total < 1000,                  // toplam düşükse
        cyclist: parsed.categories.transport <= 25,      // araba az kullanılmışsa
        recycler: parsed.categories.recycle <= 20,       // geri dönüşüm çok iyiyse
        energySaver: parsed.categories.electricity < 150,
        waterSaver: parsed.categories.water <= 20,
        cleanEnergy: parsed.categories.heating <= 30,
        zeroWaste: parsed.categories.shopping <= 40,     // alışveriş azsa
        treeFriend: parsed.categories.food <= 20,        // gıda seçimleri sürdürülebilirse
        sustainableLife: parsed.total < 500,             // toplam düşükse
      };

      setBadges([
        { id: 1, name: 'Yeşil Başlangıç', icon: '🌱', unlocked: unlocked.greenStart, description: 'İlk çevre dostu davranışını sergiledin.' },
        { id: 2, name: 'Bisikletçi', icon: '🚴‍♀️', unlocked: unlocked.cyclist, description: 'Araba yerine bisiklet kullanarak doğayı korudun.' },
        { id: 3, name: 'Atık Azaltıcı', icon: '♻️', unlocked: unlocked.recycler, description: 'Geri dönüşümde istikrarlı oldun.' },
        { id: 4, name: 'Enerji Tasarrufu', icon: '💡', unlocked: unlocked.energySaver, description: 'Elektrik tüketimini azalttın.' },
        { id: 5, name: 'Su Koruyucu', icon: '💧', unlocked: unlocked.waterSaver, description: 'Su tasarrufunu önemsiyorsun.' },
        { id: 6, name: 'Temiz Enerji', icon: '🔋', unlocked: unlocked.cleanEnergy, description: 'Daha temiz enerji yöntemleri kullandın.' },
        { id: 7, name: 'Sıfır Atık', icon: '🗑️', unlocked: unlocked.zeroWaste, description: 'Daha az alışveriş yaparak atıkları azalttın.' },
        { id: 8, name: 'Ağaç Dostu', icon: '🌳', unlocked: unlocked.treeFriend, description: 'Daha sürdürülebilir gıda seçimleri yaptın.' },
        { id: 9, name: 'Sürdürülebilir Yaşam', icon: '🌍', unlocked: unlocked.sustainableLife, description: 'Düşük karbon yaşam tarzını benimsedin.' },
      ]);
    } catch (error) {
      console.error("Error parsing carbonResults:", error);
    }
  } else {
    // Hiç veri yoksa default boş rozet seti
    setBadges([
      { id: 1, name: 'Yeşil Başlangıç', icon: '🌱', unlocked: false, description: 'İlk çevre dostu davranışını sergiledin.' },
      { id: 2, name: 'Bisikletçi', icon: '🚴‍♀️', unlocked: false, description: 'Araba yerine bisiklet kullanarak doğayı korudun.' },
      { id: 3, name: 'Atık Azaltıcı', icon: '♻️', unlocked: false, description: 'Geri dönüşümde istikrarlı oldun.' },
      { id: 4, name: 'Enerji Tasarrufu', icon: '💡', unlocked: false, description: 'Elektrik tüketimini azalttın.' },
      { id: 5, name: 'Su Koruyucu', icon: '💧', unlocked: false, description: 'Su tasarrufunu önemsiyorsun.' },
      { id: 6, name: 'Temiz Enerji', icon: '🔋', unlocked: false, description: 'Daha temiz enerji yöntemleri kullandın.' },
      { id: 7, name: 'Sıfır Atık', icon: '🗑️', unlocked: false, description: 'Daha az alışveriş yaparak atıkları azalttın.' },
      { id: 8, name: 'Ağaç Dostu', icon: '🌳', unlocked: false, description: 'Daha sürdürülebilir gıda seçimleri yaptın.' },
      { id: 9, name: 'Sürdürülebilir Yaşam', icon: '🌍', unlocked: false, description: 'Düşük karbon yaşam tarzını benimsedin.' },
    ]);
  }
}, []);


  return (
    <Box>
      <Title order={3} c="black" mb="md">Profil ve Topluluk</Title>
      <Paper
        shadow="lg"
        p="xl"
        withBorder
        mb="xl"
        style={{
          background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.05) 0%, rgba(34, 197, 94, 0.02) 100%)',
          border: '2px solid rgba(34, 197, 94, 0.1)',
          borderRadius: '16px',
        }}
      >
        <Group wrap="nowrap" align="center">
          <Avatar
            color="myColor.6"
            size="xl"
            radius="lg"
            style={{
              width: '80px',
              height: '80px',
              fontSize: '32px',
              background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
              boxShadow: '0 8px 16px rgba(34, 197, 94, 0.3)',
            }}
          >
            {user.name.charAt(0)}
          </Avatar>
          <Stack gap="xs">
            <Title order={3} c="black" fw={700}>{user.name}</Title>
            <Text c="gray" size="md" fw={500}>{user.email}</Text>
            <Text c="gray" size="sm" mt="xs" style={{ lineHeight: 1.5 }}>{user.bio}</Text>
            <Badge
              size="lg"
              color="myColor.6"
              leftSection={<IoLeaf size={16} />}
              style={{
                marginTop: '12px',
                background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                boxShadow: '0 4px 8px rgba(34, 197, 94, 0.2)',
              }}
            >
              Karbon Ayak İzi: {user.carbonFootprint}
            </Badge>
          </Stack>
        </Group>
      </Paper>

      <Divider my="lg" />

      <Title order={4} c="black" mb="md">Bu Ayın Liderleri <IoTrophy size={20} /></Title>
      <Text c="black" mb="xl">En düşük karbon ayak izine sahip kullanıcılar arasına gir ve çevresel liderliğini göster.</Text>
      <Stack gap="md">
        {topUsers.map((u, index) => (
          <Paper
            key={index}
            shadow={index === 0 ? "lg" : "xs"}
            p="lg"
            withBorder
            style={{
              background: index === 0
                ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, rgba(255, 215, 0, 0.02) 100%)'
                : 'white',
              border: index === 0
                ? '2px solid rgba(255, 215, 0, 0.3)'
                : '1px solid #e5e7eb',
              borderRadius: '12px',
              transform: index === 0 ? 'scale(1.02)' : 'scale(1)',
              transition: 'all 0.3s ease',
            }}
          >
            <Group justify="space-between" align="center">
              <Group gap="lg">
                <Box
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: index === 0
                      ? 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
                      : index === 1
                        ? 'linear-gradient(135deg, #C0C0C0 0%, #A8A8A8 100%)'
                        : 'linear-gradient(135deg, #CD7F32 0%, #A0522D 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                    fontSize: '20px',
                  }}
                >
                  {u.rank}
                </Box>
                <Box>
                  <Text c="black" fw={600} size="lg">{u.name}</Text>
                  <Text c="gray" size="md">{u.carbon} ton CO₂/yıl</Text>
                </Box>
              </Group>
              <Badge
                color="myColor.6"
                leftSection={<IoPeople size={14} />}
                size="lg"
                style={{
                  background: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
                  boxShadow: '0 4px 8px rgba(34, 197, 94, 0.2)',
                }}
              >
                {u.title}
              </Badge>
            </Group>
          </Paper>
        ))}
      </Stack>

      <Divider my="lg" />

      <Title order={4} c="black" mb="md">Rozet Sistemi <IoRibbon size={20} /></Title>
      <Text c="black" mb="xl">Çevre dostu davranışlarınla rozetleri kazan ve sürdürülebilir yaşam yolculuğunda ilerle.</Text>
      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="lg">
        {badges.map((badge) => (
          <Tooltip
            key={badge.id}
            label={badge.unlocked ? "Tebrikler! Bu rozeti kazandın! 🎉" : "Bu rozeti kazanmak için daha fazla çevre dostu davranış sergile"}
            position="top"
            withArrow
          >
            <Paper
              p="lg"
              withBorder
              style={{
                background: badge.unlocked
                  ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(34, 197, 94, 0.05) 100%)'
                  : 'linear-gradient(135deg, rgba(156, 163, 175, 0.1) 0%, rgba(156, 163, 175, 0.05) 100%)',
                border: badge.unlocked
                  ? '2px solid rgba(34, 197, 94, 0.3)'
                  : '2px solid rgba(156, 163, 175, 0.3)',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: badge.unlocked ? 'scale(1)' : 'scale(0.95)',
                opacity: badge.unlocked ? 1 : 0.6,
              }}
            >
              <Stack align="center" gap="md">
                <Box
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    background: badge.unlocked
                      ? 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)'
                      : 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: badge.unlocked
                      ? '0 6px 20px rgba(34, 197, 94, 0.4)'
                      : '0 6px 20px rgba(156, 163, 175, 0.3)',
                    transition: 'all 0.3s ease',
                    fontSize: '32px',
                  }}
                >
                  {badge.icon}
                </Box>
                <Box style={{ textAlign: 'center' }}>
                  <Text c="black" fw={600} size="md" mb="xs">{badge.name}</Text>
                  <Text c="gray" size="sm" lineClamp={2}>{badge.description}</Text>
                </Box>
              </Stack>
            </Paper>
          </Tooltip>
        ))}
      </SimpleGrid>
    </Box>
  );
});

export default ProfileCommunityPage;
