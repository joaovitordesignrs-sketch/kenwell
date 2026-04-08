import { useState } from 'react';
import { ArrowLeft, Star, MapPin, Clock, Calendar, CheckCircle, Award, GraduationCap, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';

interface Professional {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviews: number;
  photo: string;
  location: string;
  price: number;
  tags: string[];
  available: boolean;
  featured: boolean;
}

interface Review {
  id: number;
  patientName: string;
  rating: number;
  date: string;
  comment: string;
  avatar: string;
}

interface ProfessionalProfileProps {
  professional: Professional;
  onBack: () => void;
}

export function ProfessionalProfile({ professional, onBack }: ProfessionalProfileProps) {
  const [activeTab, setActiveTab] = useState<'about' | 'reviews'>('about');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Mock data for professional details
  const professionalDetails = {
    bio: 'Psicóloga clínica com ampla experiência em Terapia Cognitivo-Comportamental (TCC). Especializada no tratamento de transtornos de ansiedade, depressão e questões relacionadas ao estresse. Abordagem humanizada e baseada em evidências científicas.',
    education: [
      'Mestrado em Psicologia Clínica - USP',
      'Especialização em TCC - Instituto Beck',
      'Graduação em Psicologia - PUC-SP'
    ],
    certifications: [
      'CRP 06/123456',
      'Certificação em TCC pelo Beck Institute',
      'Formação em Mindfulness-Based Cognitive Therapy'
    ],
    languages: ['Português', 'Inglês', 'Espanhol'],
    approach: 'Abordagem integrativa com foco em TCC, combinando técnicas de mindfulness e psicologia positiva para resultados mais efetivos.',
  };

  // Mock reviews
  const reviews: Review[] = [
    {
      id: 1,
      patientName: 'Maria Silva',
      rating: 5,
      date: '15/02/2024',
      comment: 'Excelente profissional! Muito atenciosa e dedicada. As sessões têm me ajudado muito a lidar com minha ansiedade.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100'
    },
    {
      id: 2,
      patientName: 'João Santos',
      rating: 5,
      date: '10/02/2024',
      comment: 'Profissional excepcional. Senti progresso desde a primeira sessão. Recomendo muito!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100'
    },
    {
      id: 3,
      patientName: 'Ana Costa',
      rating: 5,
      date: '05/02/2024',
      comment: 'Muito empática e profissional. Me sinto muito acolhida nas sessões.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100'
    },
    {
      id: 4,
      patientName: 'Pedro Lima',
      rating: 4,
      date: '28/01/2024',
      comment: 'Ótima experiência. A doutora é muito qualificada e as técnicas que ela ensina realmente funcionam.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=100'
    }
  ];

  // Available dates (next 7 days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('pt-BR', { weekday: 'short' }),
        dayNumber: date.getDate(),
        month: date.toLocaleDateString('pt-BR', { month: 'short' })
      });
    }
    return dates;
  };

  // Available times
  const availableTimes = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const dates = getAvailableDates();

  const handleSchedule = () => {
    if (selectedDate && selectedTime) {
      alert(`Agendamento confirmado para ${selectedDate} às ${selectedTime}`);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={onBack}
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Voltar</span>
      </Button>

      {/* Professional Header */}
      <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <img
              src={professional.photo}
              alt={professional.name}
              className="w-32 h-32 rounded-full object-cover shadow-xl ring-4 ring-ring/20"
            />
            {professional.available && (
              <div className="absolute -bottom-2 -right-2 px-3 py-2 bg-primary-lighter text-primary rounded-full text-xs font-semibold shadow-lg">
                Disponível
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h1 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-2">
                  {professional.name}
                </h1>
                <p className="text-base text-primary font-medium mb-3">
                  {professional.specialty}
                </p>
              </div>
              {professional.featured && (
                <div className="px-4 py-2 bg-primary text-white rounded-full shadow-lg flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span className="text-xs font-semibold">Profissional Destaque</span>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary fill-primary" />
                <span className="text-base font-semibold text-foreground">
                  {professional.rating}
                </span>
                <span className="text-sm text-muted-foreground">
                  ({professional.reviews} avaliações)
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                <Briefcase className="w-4 h-4 text-primary" />
                {professional.experience} de experiência
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-secondary">
                <MapPin className="w-4 h-4 text-primary" />
                {professional.location}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {professional.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-2 bg-primary-lightest text-primary rounded-lg text-xs font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tabs */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-lg">
            <div className="flex border-b border-border">
              <Button
                variant="ghost"
                onClick={() => setActiveTab('about')}
                className={`flex-1 px-6 py-4 text-sm font-semibold transition-all rounded-none ${
                  activeTab === 'about'
                    ? 'bg-primary text-white'
                    : 'text-muted-foreground hover:bg-background'
                }`}
              >
                Sobre o Profissional
              </Button>
              <Button
                variant="ghost"
                onClick={() => setActiveTab('reviews')}
                className={`flex-1 px-6 py-4 text-sm font-semibold transition-all rounded-none ${
                  activeTab === 'reviews'
                    ? 'bg-primary text-white'
                    : 'text-muted-foreground hover:bg-background'
                }`}
              >
                Avaliações ({reviews.length})
              </Button>
            </div>

            <div className="p-6">
              {activeTab === 'about' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Bio */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      Sobre
                    </h3>
                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {professionalDetails.bio}
                    </p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      Abordagem Terapêutica
                    </h3>
                    <p className="text-sm text-foreground-secondary leading-relaxed">
                      {professionalDetails.approach}
                    </p>
                  </div>

                  {/* Education */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <GraduationCap className="w-5 h-5 text-primary" />
                      Formação Acadêmica
                    </h3>
                    <ul className="space-y-2">
                      {professionalDetails.education.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-foreground-secondary"
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Certifications */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      Certificações e Registros
                    </h3>
                    <ul className="space-y-2">
                      {professionalDetails.certifications.map((item, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-foreground-secondary"
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Languages */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      Idiomas
                    </h3>
                    <div className="flex gap-2">
                      {professionalDetails.languages.map((lang, index) => (
                        <span
                          key={index}
                          className="px-3 py-2 bg-background text-foreground-secondary rounded-lg text-sm font-medium"
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4 animate-fadeIn">
                  {reviews.map((review) => (
                    <div
                      key={review.id}
                      className="p-5 bg-background rounded-xl border border-border"
                    >
                      <div className="flex items-start gap-4">
                        <img
                          src={review.avatar}
                          alt={review.patientName}
                          className="w-12 h-12 rounded-full object-cover shadow-md"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <h4 className="text-sm font-semibold text-foreground">
                                {review.patientName}
                              </h4>
                              <p className="text-xs text-muted-foreground">
                                {review.date}
                              </p>
                            </div>
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating
                                      ? 'text-primary fill-primary'
                                      : 'text-border fill-border'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-foreground-secondary leading-relaxed">
                            {review.comment}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Booking */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-6 shadow-lg sticky top-6">
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Agendar Consulta
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Escolha a data e horário disponíveis
            </p>

            {/* Price */}
            <div className="mb-6 p-4 bg-primary-lightest rounded-lg">
              <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wide mb-1">
                Valor da consulta
              </p>
              <p className="text-3xl font-bold text-primary">
                R$ {professional.price}
              </p>
              <p className="text-xs text-foreground-secondary">por sessão</p>
            </div>

            {/* Date Selection */}
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                <Calendar className="w-4 h-4 text-primary" />
                Selecione a data
              </div>
              <div className="grid grid-cols-7 gap-2">
                {dates.map((date) => (
                  <Button
                    key={date.date}
                    variant="ghost"
                    onClick={() => setSelectedDate(date.date)}
                    className={`flex flex-col items-center p-2 rounded-lg text-center transition-all h-auto ${
                      selectedDate === date.date
                        ? 'bg-primary text-white shadow-lg scale-110'
                        : 'bg-background text-foreground-secondary hover:bg-secondary border border-border'
                    }`}
                  >
                    <span className="text-xs uppercase font-medium mb-1">
                      {date.dayName}
                    </span>
                    <span className="text-base font-bold">{date.dayNumber}</span>
                    <span className="text-xs">{date.month}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Time Selection */}
            {selectedDate && (
              <div className="mb-6 animate-fadeIn">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
                  <Clock className="w-4 h-4 text-primary" />
                  Selecione o horário
                </div>
                <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto">
                  {availableTimes.map((time) => (
                    <Button
                      key={time}
                      variant="ghost"
                      onClick={() => setSelectedTime(time)}
                      className={`px-3 py-3 rounded-lg text-sm font-semibold transition-all ${
                        selectedTime === time
                          ? 'bg-primary text-white shadow-lg scale-105'
                          : 'bg-background text-foreground-secondary hover:bg-secondary border border-border'
                      }`}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Confirm Button */}
            <Button
              onClick={handleSchedule}
              disabled={!selectedDate || !selectedTime}
              className={`w-full h-[52px] rounded-xl text-base font-semibold transition-all ${
                selectedDate && selectedTime
                  ? 'bg-primary text-white hover:shadow-xl hover:shadow-primary/30 hover:scale-105'
                  : 'bg-border text-placeholder cursor-not-allowed'
              }`}
            >
              {selectedDate && selectedTime
                ? 'Confirmar Agendamento'
                : 'Selecione data e horário'}
            </Button>

            {selectedDate && selectedTime && (
              <p className="text-xs text-muted-foreground text-center mt-3">
                Você será redirecionado para o pagamento
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
