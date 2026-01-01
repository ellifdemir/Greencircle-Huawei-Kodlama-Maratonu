// components/CarbonFootprintForm.tsx
"use client";
// ADD useMemo to the React import
import { useMemo } from 'react';
import { Box as MantineBox, Title, Text, Stack, NumberInput, Textarea, Button, Group, Paper, Card} from '@mantine/core';
import { Box, Text as ChakraText } from '@chakra-ui/react';
import AES256Stepper from './AES256Stepper';

// --- STYLE DEFINITIONS ---
// Define the styles ONCE, outside the component function.

const commonLabelStyles = {
	color: 'black',
	fontSize: '16px',
	fontWeight: 500,
};

const commonDescriptionStyles = {
	fontSize: '14px',
	color: 'grayTailwind.6',
};

const commonInputFocusStyles = {
	'&:focus': { borderColor: 'myColor.6' },
};

// Styles for all <NumberInput> components
const numberInputStyles = {
	label: commonLabelStyles,
	input: { color: 'black', ...commonInputFocusStyles },
	description: commonDescriptionStyles,
};

// Styles for all <Textarea> components
const textareaStyles = {
	label: commonLabelStyles,
	input: { color: 'black', ...commonInputFocusStyles },
	description: commonDescriptionStyles,
};

// Styles for the submit button
const submitButtonStyles = {
	fontSize: '18px',
	padding: '12px 24px'
};

// --- DATA DEFINITIONS ---
// Define the data arrays ONCE, outside the component function.
const carUseData = [
	{ value: 'dont_drive', label: 'Araba kullanmıyorum' },
	{ value: '<50', label: '<50 km' },
	{ value: '50-100', label: '50–100 km' },
	{ value: '100-200', label: '100–200 km' },
	{ value: '>200', label: '>200 km' }
];

// Define the steps for the stepper
const steps = [
	{ label: "Ulaşım", description: "Araç kullanımı" },
	{ label: "Ev Enerjisi", description: "Elektrik, ısıtma, su" },
	{ label: "Beslenme", description: "Yemek alışkanlıkları" },
	{ label: "Alışveriş ve Atık", description: "Tüketim ve geri dönüşüm" },
	{ label: "Notlar", description: "Ek bilgiler" }
];

const publicTransitData = [
	{ value: 'never', label: 'Hiç' },
	{ value: '1-2', label: 'Haftada 1–2 gün' },
	{ value: '3-5', label: 'Haftada 3–5 gün' },
	{ value: 'almost', label: 'Neredeyse her gün' }
];

const flightsData = [
	{ value: 'none', label: 'Hiç' },
	{ value: '1-2-short', label: '1–2 kısa uçuş' },
	{ value: '1-2-long', label: '1–2 uzun uçuş' },
	{ value: '>3', label: '>3 uçuş' }
];

const heatingMethodData = [
	{ value: 'naturalgas', label: 'Doğal gaz' },
	{ value: 'electricity', label: 'Elektrik' },
	{ value: 'coal', label: 'Kömür' },
	{ value: 'other', label: 'Diğer' },
	{ value: 'none', label: 'Hiç' }
];

const waterMindfulnessData = [
	{ value: 'very', label: 'Çok dikkatli' },
	{ value: 'average', label: 'Ortalama' },
	{ value: 'not_really', label: 'Pek değil' },
	{ value: 'dont_think', label: 'Düşünmüyorum' }
];

const dietTypeData = [
	{ value: 'mostly_meat', label: 'Çoğunlukla et' },
	{ value: 'mixed', label: 'Karışık (bazı et, bazı sebze)' },
	{ value: 'mostly_vegetarian', label: 'Çoğunlukla vejetaryen' },
	{ value: 'vegan', label: 'Vegan' }
];

const foodOriginData = [
	{ value: 'rarely', label: 'Nadiren' },
	{ value: 'sometimes', label: 'Bazen' },
	{ value: 'often', label: 'Sık sık' },
	{ value: 'almost_every_meal', label: 'Neredeyse her öğün' }
];

const shoppingFrequencyData = [
	{ value: 'rarely', label: 'Nadiren (yılda birkaç kez)' },
	{ value: '2-3months', label: 'Her 2–3 ayda bir' },
	{ value: 'monthly', label: 'Aylık' },
	{ value: 'weekly', label: 'Haftalık' }
];

const recycleFrequencyData = [
	{ value: 'always', label: 'Her zaman' },
	{ value: 'sometimes', label: 'Bazen' },
	{ value: 'rarely', label: 'Nadiren' },
	{ value: 'never', label: 'Hiç' }
];


type FormValues = {
	carUsePerWeek: string;
	publicTransitFrequency: string;
	flightsPastYear: string;
	electricityPerMonth: string;
	heatingMethod: string;
	dietType: string;
	foodOriginFrequency: string;
	shoppingFrequency: string;
	recycleFrequency: string;
	waterMindfulness: string;
	notes: string;
};

interface CarbonFootprintFormProps {
	activeStep: number;
	onUpdateStep: (step: number) => void;
	formValues: FormValues;
	onUpdateFormValue: (field: keyof FormValues, value: string) => void;
	onSubmit: (values: FormValues) => void;
}

export default function CarbonFootprintForm({ formValues, onUpdateFormValue, onSubmit, activeStep, onUpdateStep }: CarbonFootprintFormProps) {

	const handleSubmit = () => {
		onSubmit(formValues);
	};

	const nextStep = () => onUpdateStep(activeStep + 1);
	const prevStep = () => onUpdateStep(activeStep - 1);

    // Wrap the entire stepPanels array definition in useMemo
    const stepPanels = useMemo(() => [
        <Card key="panel-transport" shadow="sm" p="lg" radius="md" bg="myColor.0" withBorder mt="md" style={{ borderTop: '4px solid #10B981' }}>
            <Title order={4} fw={600} c="black" mb="md">🚗 Ulaşım</Title>
            <Stack gap="lg">
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Haftada ortalama kaç kilometre araba kullanıyorsunuz?</ChakraText>
                    <ChakraText fontSize="14px" color="gray.600" mb={2}>Yıllık kilometre cinsinden</ChakraText>
                    <select
                        value={formValues.carUsePerWeek}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('carUsePerWeek', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {carUseData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Otobüs, metro veya trenleri ne sıklıkla kullanıyorsunuz?</ChakraText>
                    <select
                        value={formValues.publicTransitFrequency}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('publicTransitFrequency', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {publicTransitData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Geçen yıl kaç uçak yolculuğu yaptınız?</ChakraText>
                    <select
                        value={formValues.flightsPastYear}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('flightsPastYear', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {flightsData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
            </Stack>
        </Card>,
        <Card key="panel-energy" shadow="sm" p="lg" radius="md" bg="myColor.0" withBorder mt="md" style={{ borderTop: '4px solid #3B82F6' }}>
            <Title order={4} fw={600} c="black" mb="md">⚡ Ev Enerjisi</Title>
            <Stack gap="lg">
                <NumberInput
                    label="Aylık elektrik faturanız yaklaşık kaç kWh?"
                    placeholder="Örn: 300"
                    description="Ortalama bir hane için 200-400 kWh'dir"
                    value={formValues.electricityPerMonth}
                    onChange={(value) => onUpdateFormValue('electricityPerMonth', value?.toString() || '')}
                    styles={numberInputStyles}
                />
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Kışın ısınmak için ana yönteminiz nedir?</ChakraText>
                    <select
                        value={formValues.heatingMethod}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('heatingMethod', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {heatingMethodData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Evde su kullanımına ne kadar dikkat ediyorsunuz?</ChakraText>
                    <select
                        value={formValues.waterMindfulness}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('waterMindfulness', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {waterMindfulnessData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
            </Stack>
        </Card>,
        // ... (The other Card panels will also be faster, but the fix is already applied)
        <Card key="panel-diet" shadow="sm" p="lg" radius="md" bg="myColor.0" withBorder mt="md">
            <Title order={4} fw={600} c="black" mb="md">🍽️ Beslenme</Title>
            <Stack gap="lg">
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Yemek alışkanlıklarınızı en iyi hangi ifade eder?</ChakraText>
                    <select
                        value={formValues.dietType}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('dietType', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {dietTypeData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Paketlenmiş veya ithal gıda ne sıklıkla yiyorsunuz?</ChakraText>
                    <select
                        value={formValues.foodOriginFrequency}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('foodOriginFrequency', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {foodOriginData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
            </Stack>
        </Card>,
        <Card key="panel-waste" shadow="sm" p="lg" radius="md" bg="myColor.0" withBorder mt="md" style={{ borderTop: '4px solid #8B5CF6' }}>
            <Title order={4} fw={600} c="black" mb="md">🛒 Alışveriş ve Atık</Title>
            <Stack gap="lg">
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Yeni kıyafet, elektronik veya gadget'lar ne sıklıkla alıyorsunuz?</ChakraText>
                    <select
                        value={formValues.shoppingFrequency}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('shoppingFrequency', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {shoppingFrequencyData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
                <Box>
                    <ChakraText fontSize="16px" fontWeight={500} color="black" mb={2}>Ev atıklarınızı ayırıp geri dönüştürüyor musunuz?</ChakraText>
                    <select
                        value={formValues.recycleFrequency}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onUpdateFormValue('recycleFrequency', e.target.value)}
                        style={{
                            width: '100%',
                            padding: '8px 12px',
                            border: '1px solid #d1d5db',
                            borderRadius: '6px',
                            backgroundColor: 'white',
                            fontSize: '14px',
                            outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#22c55e'}
                        onBlur={(e) => e.target.style.borderColor = '#d1d5db'}
                    >
                        <option value="">Seçin</option>
                        {recycleFrequencyData.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </Box>
            </Stack>
        </Card>,
        <Card key="panel-notes" shadow="sm" p="lg" radius="md" bg="myColor.0" withBorder mt="md" style={{ borderTop: '4px solid #6B7280' }}>
            <Title order={4} fw={600} c="black" mb="md">📝 Ek Notlar</Title>
            <Stack gap="lg">
                <Textarea
                    label="Ek notlar"
                    placeholder="Herhangi bir ek bilgi..."
                    description="İsteğe bağlı ek açıklamalar"
                    value={formValues.notes}
                    onChange={(event) => onUpdateFormValue('notes', event.currentTarget.value)}
                    styles={textareaStyles}
                />
            </Stack>
        </Card>
    // The dependency array lists all the values that, when changed, should cause the array to be re-created.
    ], [formValues, onUpdateFormValue]);

    return (
        <Paper p="xl" radius="lg" shadow="md" bg="grayTailwind.1" style={{ border: '2px solid #10B981' }}>
            {/* ... The rest of your component remains the same */}
            <Box>
                <Title order={2} fw={700} c="myColor.8" mb="md" ta="center">Karbon Ayak İzi Hesaplama</Title>
                <Text c="grayTailwind.7" mb="xl" ta="center" size="md">
                    Günlük alışkanlıklarını girerek çevresel etkini öğren.
                </Text>
                <form onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}>
                    <AES256Stepper
                        steps={steps}
                        activeStep={activeStep}
                        onStepClick={onUpdateStep}
                    />
                    
                    {stepPanels[activeStep]}
                    <Group justify="center" mt="xl">
                        {activeStep > 0 && <Button variant="default" onClick={prevStep}>Geri</Button>}
                        {activeStep < 4 && <Button onClick={nextStep} color="myColor.6">İleri</Button>}
                        {activeStep === 4 && <Button type="submit" color="myColor.6" size="lg" radius="md" style={submitButtonStyles}>Hesapla</Button>}
                    </Group>
                </form>
            </Box>
        </Paper>
    );
}