import { useState } from 'react';
import { FileText, Calendar, User, Download, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '../ui/button';

interface MedicalRecord {
  id: number;
  date: string;
  professional: {
    name: string;
    specialty: string;
    photo: string;
  };
  sessionNumber: number;
  mainComplaint: string;
  diagnosis?: string;
  treatment?: string;
  observations?: string;
  nextSession?: string;
}

const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: 1,
    date: '2025-03-01',
    professional: {
      name: 'Dr. Carlos Silva',
      specialty: 'Psicólogo Clínico',
      photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    },
    sessionNumber: 5,
    mainComplaint: 'Ansiedade em situações sociais',
    diagnosis: 'Transtorno de Ansiedade Social (TAS)',
    treatment: 'Terapia Cognitivo-Comportamental (TCC) com técnicas de exposição gradual. Exercícios de respiração e mindfulness.',
    observations: 'Paciente demonstrou progresso significativo na última semana. Conseguiu participar de uma reunião de trabalho com menor ansiedade. Continuar com os exercícios de exposição.',
    nextSession: '2025-03-08',
  },
  {
    id: 2,
    date: '2025-02-22',
    professional: {
      name: 'Dr. Carlos Silva',
      specialty: 'Psicólogo Clínico',
      photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
    },
    sessionNumber: 4,
    mainComplaint: 'Dificuldade para dormir e pensamentos acelerados',
    diagnosis: 'Transtorno de Ansiedade Social (TAS)',
    treatment: 'Técnicas de higiene do sono e journaling antes de dormir. Continuidade da TCC.',
    observations: 'Paciente relatou melhora parcial no sono após implementar as técnicas de higiene do sono. Reforçar a importância da rotina.',
  },
  {
    id: 3,
    date: '2025-02-15',
    professional: {
      name: 'Dra. Ana Martins',
      specialty: 'Psiquiatra',
      photo: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop',
    },
    sessionNumber: 1,
    mainComplaint: 'Avaliação psiquiátrica para ansiedade',
    diagnosis: 'Transtorno de Ansiedade Generalizada (TAG)',
    treatment: 'Iniciada medicação: Sertralina 50mg 1x ao dia. Reavaliação em 30 dias.',
    observations: 'Primeira consulta psiquiátrica. Paciente apresenta sintomas de ansiedade generalizada. Medicação prescrita com acompanhamento.',
    nextSession: '2025-03-15',
  },
];

export function PatientMedicalRecords() {
  const [expandedRecord, setExpandedRecord] = useState<number | null>(null);

  const toggleRecord = (id: number) => {
    setExpandedRecord(expandedRecord === id ? null : id);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Meu Prontuário
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Acesse o histórico completo das suas sessões e anotações dos profissionais
        </p>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {MOCK_RECORDS.map((record) => {
          const isExpanded = expandedRecord === record.id;

          return (
            <div
              key={record.id}
              className="bg-card rounded-2xl border border-border overflow-hidden shadow-md hover:shadow-lg transition-all"
            >
              {/* Record Header */}
              <button
                onClick={() => toggleRecord(record.id)}
                className="w-full p-6 flex items-center justify-between hover:bg-background transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <img
                    src={record.professional.photo}
                    alt={record.professional.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                  />
                  <div className="text-left">
                    <h3 className="text-base font-semibold text-foreground mb-1">
                      {record.professional.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">{record.professional.specialty}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 mr-4">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Sessão #{record.sessionNumber}</p>
                    <p className="text-sm font-medium text-foreground">{formatDate(record.date)}</p>
                  </div>

                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
              </button>

              {/* Record Details */}
              {isExpanded && (
                <div className="px-6 pb-6 space-y-5 border-t border-secondary pt-6 animate-fadeIn">
                  {/* Main Complaint */}
                  <div>
                    <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary" />
                      Queixa Principal
                    </h4>
                    <p className="text-sm text-foreground leading-[22px]">{record.mainComplaint}</p>
                  </div>

                  {/* Diagnosis */}
                  {record.diagnosis && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2">Diagnóstico</h4>
                      <p className="text-sm text-foreground leading-[22px]">{record.diagnosis}</p>
                    </div>
                  )}

                  {/* Treatment */}
                  {record.treatment && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2">Tratamento</h4>
                      <p className="text-sm text-foreground leading-[22px]">{record.treatment}</p>
                    </div>
                  )}

                  {/* Observations */}
                  {record.observations && (
                    <div>
                      <h4 className="text-sm font-semibold text-muted-foreground mb-2">Observações</h4>
                      <p className="text-sm text-foreground leading-[22px]">{record.observations}</p>
                    </div>
                  )}

                  {/* Next Session */}
                  {record.nextSession && (
                    <div className="bg-primary-lightest border border-primary-border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="w-4 h-4 text-primary" />
                        <h4 className="text-sm font-semibold text-primary-dark">Próxima Sessão</h4>
                      </div>
                      <p className="text-sm text-primary-darkest">{formatDate(record.nextSession)}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex items-center gap-2 h-10 px-4 bg-background text-foreground-secondary border-2 border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all">
                      <Eye className="w-4 h-4" />
                      Visualizar Completo
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2 h-10 px-4 bg-background text-foreground-secondary border-2 border-border rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all">
                      <Download className="w-4 h-4" />
                      Baixar PDF
                    </Button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Empty State for new users */}
      {MOCK_RECORDS.length === 0 && (
        <div className="bg-card rounded-2xl border border-border p-12 text-center shadow-md">
          <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-placeholder" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Nenhum registro ainda
          </h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Seus prontuários e anotações das sessões com profissionais aparecerão aqui após a primeira consulta.
          </p>
        </div>
      )}
    </div>
  );
}
