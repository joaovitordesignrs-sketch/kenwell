export type UserRole = 'patient' | 'professional';

export interface Professional {
  id: string;
  name: string;
  specialty: string;
  approach: string[];
  photo: string;
  rating: number;
  reviewCount: number;
  experience: number;
  price: number;
  description: string;
  bio: string;
  videoIntro?: string;
  availability: string[];
  languages: string[];
  crp?: string; // Número CRP
  certifications: string[];
  acceptsInsurance: boolean;
  eveningAvailable: boolean;
  weekendAvailable: boolean;
}

export interface Appointment {
  id: string;
  professionalId: string;
  professionalName: string;
  professionalPhoto: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  duration: number; // em minutos
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
  notes?: string;
  type: 'individual' | 'couple';
  sessionLink?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentMethod?: string;
  price: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  photo: string;
  role: UserRole;
  phone?: string;
}

export interface TimeSlot {
  id: string;
  professionalId: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  photo: string;
  firstSession: string;
  totalSessions: number;
  lastSession?: string;
  notes?: string;
  phone?: string;
}

export interface ClinicalNote {
  id: string;
  appointmentId: string;
  clientId: string;
  date: string;
  session: number;
  content: string;
  observations: string;
  nextSteps: string;
  createdAt: string;
}

export interface Transaction {
  id: string;
  date: string;
  clientName: string;
  amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  type: 'session' | 'package';
  paymentMethod: string;
}

export interface Content {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'audio' | 'live' | 'course';
  thumbnail: string;
  duration?: string;
  author: string;
  category: string;
  date: string;
  isLive?: boolean;
}

export interface JournalEntry {
  id: string;
  userId: string;
  date: string;
  mood: 'great' | 'good' | 'okay' | 'bad' | 'terrible';
  title: string;
  content: string;
  tags: string[];
}

export interface EmotionalTracker {
  id: string;
  userId: string;
  date: string;
  anxiety: number; // 1-10
  stress: number; // 1-10
  happiness: number; // 1-10
  energy: number; // 1-10
  notes?: string;
}
