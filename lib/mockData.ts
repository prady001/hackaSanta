export interface Patient {
  id: string;
  name: string;
  age: number;
  risk: 'urgent' | 'attention' | 'stable';
  aiInsight: string;
  lastInteraction: string;
  symptoms: {
    breathlessness: number;
    fatigue: number;
    edema: number;
    sleepPillows: number;
    nightUrination: number;
  };
  weightHistory: Array<{ date: string; weight: number }>;
  interactions: Array<{
    date: string;
    time: string;
    type: string;
    content: string;
  }>;
  contact?: string;
  address?: string;
}

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'Maria da Silva',
    age: 72,
    risk: 'urgent',
    aiInsight: 'Ganho de peso rápido (+2.1kg em 3 dias) e relato de "muita falta de ar". Pontuação de risco crítica.',
    lastInteraction: 'Hoje, 08:15',
    symptoms: {
      breathlessness: 4,
      fatigue: 3,
      edema: 4,
      sleepPillows: 3,
      nightUrination: 4,
    },
    weightHistory: [
      { date: '2024-06-14', weight: 74.2 },
      { date: '2024-06-15', weight: 74.5 },
      { date: '2024-06-16', weight: 75.0 },
      { date: '2024-06-17', weight: 75.5 },
      { date: '2024-06-18', weight: 76.4 },
      { date: '2024-06-19', weight: 77.2 },
      { date: '2024-06-20', weight: 78.5 },
    ],
    interactions: [
      { date: 'Hoje', time: '08:15', type: 'check-in', content: 'Check-in concluído. Peso: 78.5kg, Falta de Ar: 4/5' },
      { date: 'Ontem', time: '14:30', type: 'chat', content: 'Paciente perguntou: "posso comer pão?"' },
      { date: 'Há 2 dias', time: '08:12', type: 'check-in', content: 'Check-in concluído. Peso: 76.4kg, Falta de Ar: 2/5' },
    ],
    contact: '(11) 98765-4321',
    address: 'Rua Augusta, 123, São Paulo',
  },
  {
    id: '2',
    name: 'João Pereira',
    age: 68,
    risk: 'urgent',
    aiInsight: 'Dormiu com 3 travesseiros pela primeira vez esta semana e relata "cansaço um pouco maior". Atenção necessária.',
    lastInteraction: 'Hoje, 07:50',
    symptoms: {
      breathlessness: 3,
      fatigue: 3,
      edema: 2,
      sleepPillows: 3,
      nightUrination: 3,
    },
    weightHistory: [
      { date: '2024-06-14', weight: 82.1 },
      { date: '2024-06-15', weight: 82.3 },
      { date: '2024-06-16', weight: 82.7 },
      { date: '2024-06-17', weight: 83.0 },
      { date: '2024-06-18', weight: 83.2 },
      { date: '2024-06-19', weight: 83.5 },
      { date: '2024-06-20', weight: 83.8 },
    ],
    interactions: [
      { date: 'Hoje', time: '07:50', type: 'check-in', content: 'Check-in concluído. Relatou cansaço aumentado' },
      { date: 'Ontem', time: '09:00', type: 'chat', content: 'Questionou sobre restrição de líquidos' },
      { date: 'Há 2 dias', time: '08:00', type: 'check-in', content: 'Check-in normal' },
    ],
    contact: '(11) 98765-4322',
    address: 'Av. Paulista, 500, São Paulo',
  },
  {
    id: '3',
    name: 'Carmen Oliveira',
    age: 75,
    risk: 'urgent',
    aiInsight: 'Inchaço nas pernas aumentando progressivamente. Relata dificuldade para respirar ao deitar.',
    lastInteraction: 'Hoje, 06:45',
    symptoms: {
      breathlessness: 4,
      fatigue: 4,
      edema: 5,
      sleepPillows: 2,
      nightUrination: 3,
    },
    weightHistory: [
      { date: '2024-06-14', weight: 68.5 },
      { date: '2024-06-15', weight: 69.0 },
      { date: '2024-06-16', weight: 69.5 },
      { date: '2024-06-17', weight: 70.2 },
      { date: '2024-06-18', weight: 70.8 },
      { date: '2024-06-19', weight: 71.5 },
      { date: '2024-06-20', weight: 72.0 },
    ],
    interactions: [
      { date: 'Hoje', time: '06:45', type: 'alert', content: 'Alerta: aumento de inchaço reportado' },
      { date: 'Ontem', time: '08:00', type: 'check-in', content: 'Check-in com sintomas moderados' },
      { date: 'Há 2 dias', time: '07:30', type: 'check-in', content: 'Estado estável' },
    ],
    contact: '(11) 98765-4323',
    address: 'Rua Santa Catarina, 789, São Paulo',
  },
  {
    id: '4',
    name: 'Roberto Santos',
    age: 70,
    risk: 'attention',
    aiInsight: 'Leve aumento na frequência de idas ao banheiro durante a noite. Monitorar de perto.',
    lastInteraction: 'Hoje, 08:00',
    symptoms: {
      breathlessness: 2,
      fatigue: 2,
      edema: 1,
      sleepPillows: 1,
      nightUrination: 3,
    },
    weightHistory: [
      { date: '2024-06-14', weight: 85.0 },
      { date: '2024-06-15', weight: 85.2 },
      { date: '2024-06-16', weight: 85.4 },
      { date: '2024-06-17', weight: 85.5 },
      { date: '2024-06-18', weight: 85.6 },
      { date: '2024-06-19', weight: 85.8 },
      { date: '2024-06-20', weight: 85.9 },
    ],
    interactions: [
      { date: 'Hoje', time: '08:00', type: 'check-in', content: 'Leve aumento em micção noturna' },
      { date: 'Ontem', time: '08:15', type: 'check-in', content: 'Estado estável' },
      { date: 'Há 2 dias', time: '07:45', type: 'check-in', content: 'Check-in normal' },
    ],
    contact: '(11) 98765-4324',
    address: 'Rua da Consolação, 456, São Paulo',
  },
  {
    id: '5',
    name: 'Ana Costa',
    age: 69,
    risk: 'attention',
    aiInsight: 'Cansaço um pouco maior que o usual. Tomar como oportunidade preventiva.',
    lastInteraction: 'Hoje, 07:30',
    symptoms: {
      breathlessness: 2,
      fatigue: 3,
      edema: 2,
      sleepPillows: 2,
      nightUrination: 2,
    },
    weightHistory: [
      { date: '2024-06-14', weight: 72.0 },
      { date: '2024-06-15', weight: 72.2 },
      { date: '2024-06-16', weight: 72.3 },
      { date: '2024-06-17', weight: 72.5 },
      { date: '2024-06-18', weight: 72.6 },
      { date: '2024-06-19', weight: 72.7 },
      { date: '2024-06-20', weight: 72.9 },
    ],
    interactions: [
      { date: 'Hoje', time: '07:30', type: 'check-in', content: 'Relato de cansaço moderado' },
      { date: 'Ontem', time: '08:00', type: 'check-in', content: 'Estado estável' },
      { date: 'Há 2 dias', time: '07:00', type: 'check-in', content: 'Tudo normal' },
    ],
    contact: '(11) 98765-4325',
    address: 'Av. Consolação, 1000, São Paulo',
  },
];

export const getPatientById = (id: string): Patient | undefined => {
  return mockPatients.find(p => p.id === id);
};

export const getUrgentCount = () => mockPatients.filter(p => p.risk === 'urgent').length;
export const getAttentionCount = () => mockPatients.filter(p => p.risk === 'attention').length;

