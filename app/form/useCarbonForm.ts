import { useState, useCallback } from 'react';

// Önce tip tanımı gelsin
export type FormValues = {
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

// Cevap → Sayısal değer tablosu
const mappings = {
  carUsePerWeek: {
    "araba kullanmıyorum": 0,
    "50 km ve az": 25,
    "50-100": 75,
    "100-200": 150,
    "200ve fazla": 250,
  },
  publicTransitFrequency: {
    "hiç": 0,
    "haftada 1-2 gün": 2,
    "haftada 3-5 gün": 4,
    "neredeyse her gün": 7,
  },
  flightsPastYear: {
    "hiç": 0,
    "1-2 kısa uçuş": 2,
    "1-2 uzun uçuş": 4,
  },
  heatingMethod: {
    "doğalgaz": 50,
    "elektrik": 70,
    "kömür": 120,
    "diğer": 30,
    "hiç": 0,
  },
  waterMindfulness: {
    "çok dikkatli": 10,
    "ortalama": 30,
    "pek değil": 50,
    "düşünmüyorum": 70,
  },
  dietType: {
    "çoğunlukla et": 150,
    "karışık": 100,
    "çoğunlukla vejeeryan": 60,
    "vegan": 30,
  },
  foodOriginFrequency: {
    "nadiren": 10,
    "bazen": 30,
    "sık sık": 60,
    "neredeyse her öğün": 100,
  },
  shoppingFrequency: {
    "nadiren(yılda bikaç kez)": 20,
    "her 2-3 ayda bir": 40,
    "aylık": 80,
    "haftalık": 120,
  },
  recycleFrequency: {
    "her zaman": 10,
    "bazen": 40,
    "nadiren": 70,
    "hiç": 100,
  },
};

function calculateCarbon(values: FormValues): number {
  let total = 0;

  if (values.carUsePerWeek) {
    total += mappings.carUsePerWeek[values.carUsePerWeek as keyof typeof mappings.carUsePerWeek] || 0;
  }
  if (values.publicTransitFrequency) {
    total += mappings.publicTransitFrequency[values.publicTransitFrequency as keyof typeof mappings.publicTransitFrequency] || 0;
  }
  if (values.flightsPastYear) {
    total += mappings.flightsPastYear[values.flightsPastYear as keyof typeof mappings.flightsPastYear] || 0;
  }
  if (values.electricityPerMonth) {
    const elec = parseFloat(values.electricityPerMonth) || 0;
    total += elec * 0.5; // katsayı örnek
  }
  if (values.heatingMethod) {
    total += mappings.heatingMethod[values.heatingMethod as keyof typeof mappings.heatingMethod] || 0;
  }
  if (values.dietType) {
    total += mappings.dietType[values.dietType as keyof typeof mappings.dietType] || 0;
  }
  if (values.foodOriginFrequency) {
    total += mappings.foodOriginFrequency[values.foodOriginFrequency as keyof typeof mappings.foodOriginFrequency] || 0;
  }
  if (values.shoppingFrequency) {
    total += mappings.shoppingFrequency[values.shoppingFrequency as keyof typeof mappings.shoppingFrequency] || 0;
  }
  if (values.recycleFrequency) {
    total += mappings.recycleFrequency[values.recycleFrequency as keyof typeof mappings.recycleFrequency] || 0;
  }
  if (values.waterMindfulness) {
    total += mappings.waterMindfulness[values.waterMindfulness as keyof typeof mappings.waterMindfulness] || 0;
  }

  return total;
}



const initialValues: FormValues = {
  carUsePerWeek: '',
  publicTransitFrequency: '',
  flightsPastYear: '',
  electricityPerMonth: '',
  heatingMethod: '',
  dietType: '',
  foodOriginFrequency: '',
  shoppingFrequency: '',
  recycleFrequency: '',
  waterMindfulness: '',
  notes: '',
};

export function useCarbonForm() {
  const [activeStep, setActiveStep] = useState(0);
  const [formValues, setFormValues] = useState<FormValues>(initialValues);

  const handleUpdateStep = useCallback((step: number) => {
    setActiveStep(step);
  }, []);

  const updateFormValue = useCallback((field: keyof FormValues, value: string) => {
    setFormValues(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  // Form submit
const handleFormSubmit = useCallback((values: FormValues) => {
  const totalEmission = calculateCarbon(values);

  const categoryScores = {
    transport: mappings.carUsePerWeek[values.carUsePerWeek as keyof typeof mappings.carUsePerWeek] || 0,
    publicTransit: mappings.publicTransitFrequency[values.publicTransitFrequency as keyof typeof mappings.publicTransitFrequency] || 0,
    flights: mappings.flightsPastYear[values.flightsPastYear as keyof typeof mappings.flightsPastYear] || 0,
    electricity: (parseFloat(values.electricityPerMonth) || 0) * 0.5,
    heating: mappings.heatingMethod[values.heatingMethod as keyof typeof mappings.heatingMethod] || 0,
    diet: mappings.dietType[values.dietType as keyof typeof mappings.dietType] || 0,
    food: mappings.foodOriginFrequency[values.foodOriginFrequency as keyof typeof mappings.foodOriginFrequency] || 0,
    shopping: mappings.shoppingFrequency[values.shoppingFrequency as keyof typeof mappings.shoppingFrequency] || 0,
    recycle: mappings.recycleFrequency[values.recycleFrequency as keyof typeof mappings.recycleFrequency] || 0,
    water: mappings.waterMindfulness[values.waterMindfulness as keyof typeof mappings.waterMindfulness] || 0,
  };

  // Rozetleri form submit’te aynı şekilde kaydediyoruz
  const unlockedBadges = {
    greenStart: true,
    cyclist: values.carUsePerWeek === "araba kullanmıyorum" || values.carUsePerWeek === "50 km ve az",
    recycler: values.recycleFrequency === "her zaman",
    energySaver: parseFloat(values.electricityPerMonth || "0") < 100,
    waterSaver: values.waterMindfulness === "çok dikkatli",
    cleanEnergy: values.heatingMethod === "diğer" || values.heatingMethod === "hiç",
    zeroWaste: values.shoppingFrequency === "nadiren(yılda bikaç kez)",
    treeFriend: values.foodOriginFrequency === "nadiren",
    sustainableLife: totalEmission < 500
  };

  localStorage.setItem("carbonResults", JSON.stringify({
    total: totalEmission,
    categories: categoryScores,
    badges: unlockedBadges
  }));

  alert(`Tahmini yıllık karbon ayak izin: ${totalEmission} kg CO2e`);

  // PROFİL SAYFASINA YÖNLENDİRME
  window.location.href = "/home"; 
}, []);



  return {
    activeStep,
    formValues,
    handleUpdateStep,
    updateFormValue,
    handleFormSubmit,
  };
}
