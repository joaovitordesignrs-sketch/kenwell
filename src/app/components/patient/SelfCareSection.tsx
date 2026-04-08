import { PlayCircle, Radio, BookOpen, GraduationCap, Heart, TrendingUp } from 'lucide-react';
import { Content } from '../../types';
import { Button } from '../ui/button';

interface SelfCareSectionProps {
  contents: Content[];
}

export function SelfCareSection({ contents }: SelfCareSectionProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <PlayCircle className="w-5 h-5" />;
      case 'live':
        return <Radio className="w-5 h-5" />;
      case 'audio':
        return <Heart className="w-5 h-5" />;
      case 'course':
        return <GraduationCap className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  const getTypeLabel = (type: string) => {
    const labels = {
      video: 'Vídeo',
      live: 'Ao Vivo',
      audio: 'Áudio',
      course: 'Curso',
      article: 'Artigo'
    };
    return labels[type as keyof typeof labels] || type;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Autocuidado e Bem-estar</h2>
          <p className="text-muted-foreground">Conteúdos selecionados para seu desenvolvimento emocional</p>
        </div>
        <Button variant="ghost" className="text-primary hover:bg-primary-lightest">
          Ver todos
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contents.map((content) => (
          <div
            key={content.id}
            className="bg-card rounded-xl shadow-sm border border-border overflow-hidden hover:shadow-lg transition-all group cursor-pointer"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={content.thumbnail}
                alt={content.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {content.isLive && (
                <div className="absolute top-3 left-3 px-3 py-1 bg-destructive text-white text-xs font-medium rounded-full flex items-center gap-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                  AO VIVO
                </div>
              )}

              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-foreground text-xs font-medium rounded">
                  {getTypeLabel(content.type)}
                </span>
                {content.duration && (
                  <span className="px-2 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded">
                    {content.duration}
                  </span>
                )}
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-start gap-2 mb-2">
                <div className="text-primary mt-0.5">
                  {getIcon(content.type)}
                </div>
                <h3 className="font-semibold text-foreground line-clamp-2 flex-grow">
                  {content.title}
                </h3>
              </div>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {content.description}
              </p>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{content.author}</span>
                <span className="px-2 py-1 bg-primary-lightest text-primary-dark rounded">
                  {content.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-8 text-white">
        <div className="flex items-start gap-6">
          <div className="w-12 h-12 bg-card/10 rounded-xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="flex-grow">
            <h3 className="text-xl font-semibold mb-2">Acompanhe sua Jornada</h3>
            <p className="text-white/90 mb-4">
              Use nossas ferramentas de acompanhamento emocional para entender melhor seus padrões e progressos
            </p>
            <div className="flex flex-wrap gap-3">
              <Button className="px-4 py-2 bg-card text-primary rounded-lg font-medium hover:bg-card/90 transition-colors">
                Diário Emocional
              </Button>
              <Button variant="outline" className="px-4 py-2 bg-card/10 backdrop-blur-sm text-white border border-card/20 rounded-lg font-medium hover:bg-card/20 transition-colors">
                Teste de Bem-estar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
