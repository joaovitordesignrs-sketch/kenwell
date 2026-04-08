import { BookOpen, Video, Headphones, Heart, TrendingUp, Smile } from 'lucide-react';
import { Button } from '../ui/button';

export function SelfCare() {
  const resources = [
    {
      id: 1,
      title: 'Guia de Respiração Consciente',
      description: 'Técnicas de respiração para reduzir ansiedade',
      type: 'Artigo',
      duration: '5 min',
      icon: BookOpen,
      color: 'bg-primary-lightest',
      iconBg: 'bg-primary',
    },
    {
      id: 2,
      title: 'Meditação Guiada para Dormir',
      description: 'Áudio relaxante para uma noite tranquila',
      type: 'Áudio',
      duration: '15 min',
      icon: Headphones,
      color: 'bg-primary-lightest',
      iconBg: 'bg-primary-dark',
    },
    {
      id: 3,
      title: 'Yoga para Iniciantes',
      description: 'Sequência simples para começar o dia',
      type: 'Vídeo',
      duration: '20 min',
      icon: Video,
      color: 'bg-primary-lighter',
      iconBg: 'bg-primary',
    },
    {
      id: 4,
      title: 'Diário de Gratidão',
      description: 'Pratique gratidão diariamente',
      type: 'Exercício',
      duration: '10 min',
      icon: Heart,
      color: 'bg-primary-lightest',
      iconBg: 'bg-primary',
    },
  ];

  const moodTracker = [
    { day: 'Seg', mood: 4 },
    { day: 'Ter', mood: 3 },
    { day: 'Qua', mood: 5 },
    { day: 'Qui', mood: 4 },
    { day: 'Sex', mood: 5 },
    { day: 'Sáb', mood: 4 },
    { day: 'Dom', mood: 5 },
  ];

  const getMoodEmoji = (mood: number) => {
    const emojis = ['😢', '😕', '😐', '🙂', '😊'];
    return emojis[mood - 1] || '😐';
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-2">
          Autocuidado
        </h1>
        <p className="text-sm text-[#6a7282] leading-[20px] tracking-[-0.011em]">
          Ferramentas e recursos para seu bem-estar
        </p>
      </div>

      {/* Mood Check-in */}
      <div className="bg-primary-lightest rounded-xl border border-primary-border p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Smile className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-semibold text-foreground leading-[28px] tracking-[-0.022em]">
            Como você está se sentindo hoje?
          </h2>
        </div>

        <div className="flex gap-3 mb-4">
          {[1, 2, 3, 4, 5].map((mood) => (
            <Button
              key={mood}
              variant="outline"
              className="flex-1 h-16 bg-card rounded-lg border border-border hover:border-primary hover:bg-card/50 transition-all flex items-center justify-center text-3xl"
            >
              {getMoodEmoji(mood)}
            </Button>
          ))}
        </div>

        <p className="text-xs text-[#6a7282] text-center">
          Registre seu humor diariamente para acompanhar seu progresso
        </p>
      </div>

      {/* Mood Tracker */}
      <div className="bg-card rounded-xl border border-border p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em]">
            Sua Semana
          </h2>
        </div>

        <div className="flex items-end justify-between gap-2 h-32">
          {moodTracker.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div
                className="w-full bg-primary rounded-t-lg transition-all hover:bg-primary-dark"
                style={{ height: `${day.mood * 20}%` }}
              />
              <span className="text-xs text-[#6a7282] font-medium">
                {day.day}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div>
        <h2 className="text-xl font-semibold text-foreground leading-[28px] tracking-[-0.022em] mb-4">
          Recursos para Você
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((resource) => {
            const Icon = resource.icon;
            return (
              <div
                key={resource.id}
                className={`${resource.color} rounded-xl border border-border p-6 cursor-pointer hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${resource.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-base font-semibold text-foreground leading-[24px] tracking-[-0.02em]">
                        {resource.title}
                      </h3>
                      <span className="px-2 py-1 bg-white/50 rounded-md text-xs font-medium text-foreground-secondary">
                        {resource.duration}
                      </span>
                    </div>
                    <p className="text-sm text-[#6a7282] leading-[20px] tracking-[-0.011em] mb-3">
                      {resource.description}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-card rounded-md text-xs font-medium text-foreground-secondary">
                        {resource.type}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Daily Tips */}
      <div className="mt-6 bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-4">
          Dica do Dia
        </h2>

        <div className="flex gap-4">
          <div className="w-12 h-12 bg-warning-light rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">💡</span>
          </div>
          <div>
            <p className="text-sm text-foreground-secondary leading-[20px] tracking-[-0.011em] mb-3">
              <strong className="text-foreground">Pratique a regra dos 5-5-5:</strong> Quando sentir ansiedade, identifique 5 coisas que você pode ver, 5 que pode tocar e 5 que pode ouvir. Isso ajuda a trazer sua mente de volta ao momento presente.
            </p>
            <Button className="h-9 px-4 rounded-sm text-sm font-medium">
              Experimentar Agora
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
