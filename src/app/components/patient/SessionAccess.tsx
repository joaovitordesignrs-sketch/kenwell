import { Video, Calendar, Clock, ExternalLink } from 'lucide-react';

export function SessionAccess() {
  const activeSessions = [
    {
      id: 1,
      professional: {
        name: 'Dra. Ana Silva',
        specialty: 'Psicóloga Clínica',
        photo: 'https://images.unsplash.com/photo-1733685318562-c726472bc1db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200',
      },
      date: '28 de fevereiro de 2026',
      time: '14:00 - 15:00',
      link: 'https://meet.example.com/abc123',
      status: 'ready',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-foreground leading-[36px] tracking-[-0.022em] mb-2">
          Acesso às Sessões
        </h1>
        <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
          Entre nas suas consultas online
        </p>
      </div>

      {/* Active Sessions */}
      {activeSessions.length > 0 ? (
        <div className="space-y-4 mb-8">
          {activeSessions.map((session) => (
            <div
              key={session.id}
              className="bg-card rounded-xl border border-border p-6"
            >
              <div className="flex gap-4">
                <img
                  src={session.professional.photo}
                  alt={session.professional.name}
                  className="w-20 h-20 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-1">
                        {session.professional.name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                        {session.professional.specialty}
                      </p>
                    </div>
                    <div className="inline-flex items-center h-[28px] px-3 bg-primary-lighter text-primary rounded-full border border-primary-border">
                      <span className="text-xs font-medium">
                        Disponível
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Calendar className="w-4 h-4" />
                      {session.date}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-foreground-secondary leading-[20px]">
                      <Clock className="w-4 h-4" />
                      {session.time}
                    </div>
                  </div>

                  <button className="flex items-center gap-2 h-[48px] px-6 bg-primary text-white rounded-sm text-sm font-medium hover:bg-primary-dark transition-colors">
                    <Video className="w-5 h-5" />
                    Entrar na Sessão
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* How it Works */}
      <div className="bg-primary-lightest rounded-xl border border-primary-border p-6">
        <h2 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-4">
          Como funciona
        </h2>
        
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
              1
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground leading-[20px] mb-1">
                Aguarde o horário da consulta
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                O botão "Entrar na Sessão" ficará disponível 10 minutos antes do horário agendado
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
              2
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground leading-[20px] mb-1">
                Verifique sua conexão
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Certifique-se de que sua câmera e microfone estão funcionando corretamente
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
              3
            </div>
            <div>
              <h3 className="text-sm font-semibold text-foreground leading-[20px] mb-1">
                Entre na sala virtual
              </h3>
              <p className="text-sm text-muted-foreground leading-[20px] tracking-[-0.011em]">
                Clique no botão para acessar a videochamada com seu profissional
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Requirements */}
      <div className="mt-6 bg-card rounded-xl border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground leading-[24px] tracking-[-0.02em] mb-4">
          Requisitos Técnicos
        </h2>
        
        <ul className="space-y-2">
          <li className="flex items-start gap-2 text-sm text-foreground-secondary leading-[20px]">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
            Conexão de internet estável (mínimo 5 Mbps)
          </li>
          <li className="flex items-start gap-2 text-sm text-foreground-secondary leading-[20px]">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
            Câmera e microfone funcionando
          </li>
          <li className="flex items-start gap-2 text-sm text-foreground-secondary leading-[20px]">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
            Navegador atualizado (Chrome, Firefox, Safari ou Edge)
          </li>
          <li className="flex items-start gap-2 text-sm text-foreground-secondary leading-[20px]">
            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
            Ambiente tranquilo e privado
          </li>
        </ul>
      </div>
    </div>
  );
}
