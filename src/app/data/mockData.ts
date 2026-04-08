import { Professional, Appointment, User, Client, ClinicalNote, Transaction, Content, JournalEntry, TimeSlot } from '../types';

export const mockProfessionals: Professional[] = [
  {
    id: '1',
    name: 'Dra. Ana Silva',
    specialty: 'Psicóloga Clínica',
    approach: ['Cognitivo-Comportamental', 'Mindfulness'],
    photo: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0aGVyYXBpc3QlMjB3b21hbiUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTc4NDk0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.9,
    reviewCount: 127,
    experience: 12,
    price: 180,
    description: 'Especialista em terapia cognitivo-comportamental, ansiedade e depressão.',
    bio: 'Psicóloga com mais de 12 anos de experiência clínica. Especialista em TCC e técnicas de mindfulness para tratamento de ansiedade, depressão e estresse. Atendimento humanizado e baseado em evidências científicas.',
    availability: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
    languages: ['Português', 'Inglês'],
    crp: 'CRP 06/123456',
    certifications: ['Especialização em TCC', 'Certificação em Mindfulness', 'Formação em EMDR'],
    acceptsInsurance: true,
    eveningAvailable: true,
    weekendAvailable: false
  },
  {
    id: '2',
    name: 'Dr. Carlos Mendes',
    specialty: 'Psicólogo',
    approach: ['Psicanálise', 'Terapia Integrativa'],
    photo: 'https://images.unsplash.com/photo-1771050889377-b68415885c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwc3ljaG9sb2dpc3QlMjBtYW4lMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4NjI0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.8,
    reviewCount: 89,
    experience: 8,
    price: 160,
    description: 'Focado em desenvolvimento pessoal, relacionamentos e gestão de estresse.',
    bio: 'Psicólogo clínico com abordagem integrativa. Experiência em terapia de casal, desenvolvimento pessoal e gestão de conflitos. Atendimento empático e personalizado.',
    availability: ['Seg', 'Qua', 'Sex', 'Sáb'],
    languages: ['Português', 'Espanhol'],
    crp: 'CRP 06/234567',
    certifications: ['Formação em Psicanálise', 'Especialização em Terapia de Casal'],
    acceptsInsurance: false,
    eveningAvailable: true,
    weekendAvailable: true
  },
  {
    id: '3',
    name: 'Dra. Maria Santos',
    specialty: 'Terapeuta',
    approach: ['Terapia Familiar', 'Gestalt'],
    photo: 'https://images.unsplash.com/photo-1736939666660-d4c776e0532c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb3Vuc2Vsb3IlMjB3b21hbnxlbnwxfHx8fDE3NzE4MjMwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5.0,
    reviewCount: 203,
    experience: 15,
    price: 200,
    description: 'Especialista em trauma, luto e terapia familiar.',
    bio: 'Terapeuta com vasta experiência em trauma, luto e dinâmica familiar. Utiliza abordagem Gestalt para promover autoconhecimento e transformação pessoal.',
    availability: ['Ter', 'Qua', 'Qui', 'Sex'],
    languages: ['Português'],
    crp: 'CRP 06/345678',
    certifications: ['Especialização em Trauma', 'Formação em Gestalt-Terapia', 'Certificação em Luto'],
    acceptsInsurance: true,
    eveningAvailable: false,
    weekendAvailable: false
  },
  {
    id: '4',
    name: 'Dr. Pedro Costa',
    specialty: 'Psiquiatra',
    approach: ['Psiquiatria Clínica', 'Terapia Medicamentosa'],
    photo: 'https://images.unsplash.com/photo-1769555949533-703d68e62a02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwc3ljaGlhdHJpc3QlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzE4NjI0ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 4.7,
    reviewCount: 156,
    experience: 10,
    price: 250,
    description: 'Psiquiatra com foco em transtornos de ansiedade, depressão e transtornos do humor.',
    bio: 'Médico psiquiatra especializado em transtornos de ansiedade, depressão e bipolaridade. Atendimento baseado em evidências com acompanhamento próximo.',
    availability: ['Seg', 'Ter', 'Qui', 'Sex'],
    languages: ['Português', 'Inglês'],
    crp: 'CRM 123456',
    certifications: ['Residência em Psiquiatria', 'Especialização em Psicofarmacologia'],
    acceptsInsurance: true,
    eveningAvailable: true,
    weekendAvailable: false
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    professionalId: '1',
    professionalName: 'Dra. Ana Silva',
    professionalPhoto: mockProfessionals[0].photo,
    patientId: 'patient-1',
    patientName: 'João Silva',
    date: '2026-02-28',
    time: '14:00',
    duration: 50,
    status: 'scheduled',
    notes: 'Primeira consulta - Ansiedade',
    type: 'individual',
    sessionLink: 'https://meet.google.com/abc-defg-hij',
    paymentStatus: 'paid',
    paymentMethod: 'PIX',
    price: 180
  },
  {
    id: '2',
    professionalId: '2',
    professionalName: 'Dr. Carlos Mendes',
    professionalPhoto: mockProfessionals[1].photo,
    patientId: 'patient-1',
    patientName: 'João Silva',
    date: '2026-02-15',
    time: '10:00',
    duration: 50,
    status: 'completed',
    type: 'individual',
    paymentStatus: 'paid',
    paymentMethod: 'Cartão de Crédito',
    price: 160
  },
  {
    id: '3',
    professionalId: '1',
    professionalName: 'Dra. Ana Silva',
    professionalPhoto: mockProfessionals[0].photo,
    patientId: 'patient-1',
    patientName: 'João Silva',
    date: '2026-03-05',
    time: '15:00',
    duration: 50,
    status: 'scheduled',
    type: 'individual',
    sessionLink: 'https://meet.google.com/xyz-abcd-efg',
    paymentStatus: 'pending',
    price: 180
  }
];

export const mockPatient: User = {
  id: 'patient-1',
  name: 'João Silva',
  email: 'joao.silva@email.com',
  photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200',
  role: 'patient',
  phone: '(11) 98765-4321'
};

export const mockProfessional: User = {
  id: 'prof-1',
  name: 'Dra. Ana Silva',
  email: 'ana.silva@kenwell.com',
  photo: mockProfessionals[0].photo,
  role: 'professional',
  phone: '(11) 91234-5678'
};

// Alias for backwards compatibility
export const mockProfessionalUser = mockProfessional;

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    photo: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200',
    firstSession: '2026-01-15',
    totalSessions: 8,
    lastSession: '2026-02-15',
    phone: '(11) 98765-4321',
    notes: 'Paciente comprometido com o processo. Evolução positiva no manejo da ansiedade.'
  },
  {
    id: 'client-2',
    name: 'Maria Oliveira',
    email: 'maria.oliveira@email.com',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200',
    firstSession: '2025-11-20',
    totalSessions: 16,
    lastSession: '2026-02-20',
    phone: '(11) 97654-3210',
    notes: 'Trabalhando questões relacionadas ao luto.'
  },
  {
    id: 'client-3',
    name: 'Carlos Santos',
    email: 'carlos.santos@email.com',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    firstSession: '2026-02-01',
    totalSessions: 4,
    lastSession: '2026-02-22',
    phone: '(11) 96543-2109'
  }
];

export const mockClinicalNotes: ClinicalNote[] = [
  {
    id: 'note-1',
    appointmentId: '2',
    clientId: 'client-1',
    date: '2026-02-15',
    session: 8,
    content: 'Paciente relatou melhora significativa nos sintomas de ansiedade. Continuou praticando as técnicas de respiração e mindfulness aprendidas nas sessões anteriores.',
    observations: 'Apresentou maior clareza ao descrever suas emoções. Demonstrou progresso no reconhecimento de padrões de pensamento.',
    nextSteps: 'Continuar com exercícios de exposição gradual. Introduzir técnicas de reestruturação cognitiva.',
    createdAt: '2026-02-15T11:00:00'
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: 'trans-1',
    date: '2026-02-15',
    clientName: 'João Silva',
    amount: 180,
    status: 'completed',
    type: 'session',
    paymentMethod: 'PIX'
  },
  {
    id: 'trans-2',
    date: '2026-02-20',
    clientName: 'Maria Oliveira',
    amount: 180,
    status: 'completed',
    type: 'session',
    paymentMethod: 'Cartão de Crédito'
  },
  {
    id: 'trans-3',
    date: '2026-02-22',
    clientName: 'Carlos Santos',
    amount: 180,
    status: 'pending',
    type: 'session',
    paymentMethod: 'Boleto'
  }
];

export const mockContent: Content[] = [
  {
    id: 'content-1',
    title: 'Gerenciando a Ansiedade no Dia a Dia',
    description: 'Aprenda técnicas práticas para lidar com a ansiedade cotidiana e recuperar seu bem-estar.',
    type: 'video',
    thumbnail: 'https://images.unsplash.com/photo-1635545999375-057ee4013deb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwd2VsbG5lc3MlMjBtaW5kZnVsbmVzc3xlbnwxfHx8fDE3NzE4NjI0NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '15 min',
    author: 'Dra. Ana Silva',
    category: 'Ansiedade',
    date: '2026-02-20'
  },
  {
    id: 'content-2',
    title: 'Live: Saúde Mental no Trabalho',
    description: 'Discussão ao vivo sobre como manter o equilíbrio mental no ambiente profissional.',
    type: 'live',
    thumbnail: 'https://images.unsplash.com/photo-1620147512372-9e00421556bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjB3b3Jrc2hvcCUyMGdyb3VwfGVufDF8fHx8MTc3MTg2MjY3NXww&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '1 hora',
    author: 'Dr. Carlos Mendes',
    category: 'Bem-estar',
    date: '2026-02-25',
    isLive: true
  },
  {
    id: 'content-3',
    title: 'Meditação Guiada para Iniciantes',
    description: 'Uma sessão de meditação guiada perfeita para quem está começando.',
    type: 'audio',
    thumbnail: 'https://images.unsplash.com/photo-1635545999375-057ee4013deb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwd2VsbG5lc3MlMjBtaW5kZnVsbmlzc3xlbnwxfHx8fDE3NzE4NjI0NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '10 min',
    author: 'Dra. Maria Santos',
    category: 'Mindfulness',
    date: '2026-02-18'
  },
  {
    id: 'content-4',
    title: 'Curso: Superando a Depressão',
    description: 'Curso completo com estratégias baseadas em evidências para superar a depressão.',
    type: 'course',
    thumbnail: 'https://images.unsplash.com/photo-1726377240070-19b747fc9f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqb3VybmFsJTIwd3JpdGluZyUyMGVtb3Rpb25hbHxlbnwxfHx8fDE3NzE4NjI2NzV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    duration: '4 semanas',
    author: 'Dr. Pedro Costa',
    category: 'Depressão',
    date: '2026-02-10'
  }
];

export const mockJournalEntries: JournalEntry[] = [
  {
    id: 'journal-1',
    userId: 'patient-1',
    date: '2026-02-23',
    mood: 'good',
    title: 'Um dia produtivo',
    content: 'Consegui completar todas as minhas tarefas hoje. Me senti mais focado e menos ansioso. As técnicas de respiração têm ajudado muito.',
    tags: ['trabalho', 'ansiedade', 'produtividade']
  },
  {
    id: 'journal-2',
    userId: 'patient-1',
    date: '2026-02-22',
    mood: 'okay',
    title: 'Altos e baixos',
    content: 'Dia com alguns desafios, mas consegui lidar melhor com as situações estressantes.',
    tags: ['estresse', 'crescimento']
  }
];
