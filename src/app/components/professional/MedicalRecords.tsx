import { useState } from 'react';
import { Search, Filter, FileText, Calendar, Clock, Plus, Edit, Eye, User, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface Patient {
  id: number;
  name: string;
  photo: string;
}

interface MedicalRecord {
  id: number;
  patient: Patient;
  date: string;
  time: string;
  sessionNumber: number;
  mainComplaint?: string;
  diagnosis?: string;
  treatment?: string;
  observations?: string;
  nextSession?: string;
  status: 'completed' | 'draft';
}

const MOCK_PATIENTS: Patient[] = [
  {
    id: 1,
    name: 'João Silva',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    id: 2,
    name: 'Maria Santos',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    id: 3,
    name: 'Pedro Costa',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
];

const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: 1,
    patient: MOCK_PATIENTS[0],
    date: '2026-02-24',
    time: '14:00',
    sessionNumber: 5,
    mainComplaint: 'Ansiedade em situações sociais',
    diagnosis: 'Transtorno de Ansiedade Social (TAS)',
    treatment: 'Terapia Cognitivo-Comportamental (TCC) com técnicas de exposição gradual.',
    observations: 'Paciente demonstrou progresso significativo. Continuar com exercícios de exposição.',
    nextSession: '2026-03-03',
    status: 'completed',
  },
  {
    id: 2,
    patient: MOCK_PATIENTS[1],
    date: '2026-02-23',
    time: '10:00',
    sessionNumber: 3,
    mainComplaint: 'Dificuldade para dormir',
    diagnosis: 'Insônia relacionada a ansiedade',
    treatment: 'Técnicas de higiene do sono e exercícios de relaxamento.',
    observations: 'Melhora parcial. Reforçar técnicas antes de dormir.',
    status: 'completed',
  },
  {
    id: 3,
    patient: MOCK_PATIENTS[2],
    date: '2026-02-22',
    time: '16:00',
    sessionNumber: 1,
    status: 'draft',
  },
];

export function MedicalRecords() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    mainComplaint: '',
    diagnosis: '',
    treatment: '',
    observations: '',
    nextSession: '',
  });

  const filteredRecords = MOCK_RECORDS.filter(record =>
    record.patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const handleOpenRecord = (record: MedicalRecord) => {
    setSelectedRecord(record);
    setFormData({
      mainComplaint: record.mainComplaint || '',
      diagnosis: record.diagnosis || '',
      treatment: record.treatment || '',
      observations: record.observations || '',
      nextSession: record.nextSession || '',
    });
    setIsEditing(record.status === 'draft');
  };

  const handleCloseRecord = () => {
    setSelectedRecord(null);
    setIsEditing(false);
    setFormData({
      mainComplaint: '',
      diagnosis: '',
      treatment: '',
      observations: '',
      nextSession: '',
    });
  };

  const handleSaveRecord = () => {
    // Aqui seria feita a requisição para salvar o prontuário
    console.log('Salvando prontuário:', { ...selectedRecord, ...formData });
    handleCloseRecord();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-foreground leading-[40px] tracking-[-0.022em] mb-2">
          Prontuário Digital
        </h1>
        <p className="text-sm text-muted-foreground leading-[22px] tracking-[-0.011em]">
          Gerencie os registros clínicos dos seus pacientes
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4">
        <div className="flex-1 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-placeholder transition-colors group-focus-within:text-primary" />
          <Input
            type="text"
            placeholder="Buscar paciente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full h-[52px] pl-12 pr-4 bg-card border-2 border-border rounded-xl text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all shadow-sm hover:shadow-md"
          />
        </div>
        <Button variant="outline" className="h-[52px] px-6 bg-card border-2 border-border rounded-xl text-foreground-secondary hover:border-primary/50 transition-all flex items-center gap-2 shadow-sm hover:shadow-md">
          <Filter className="w-4 h-4" />
          Filtros
        </Button>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.map((record) => (
          <div
            key={record.id}
            onClick={() => handleOpenRecord(record)}
            className="bg-card rounded-2xl border border-border p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group hover:scale-[1.01]"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <img
                  src={record.patient.photo}
                  alt={record.patient.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-border"
                />
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {record.patient.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-primary" />
                      {formatDate(record.date)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-primary" />
                      {record.time}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-2 rounded-full text-sm font-semibold ${
                  record.status === 'completed'
                    ? 'bg-primary-lighter text-primary'
                    : 'bg-warning-light text-warning'
                }`}>
                  Sessão {record.sessionNumber}
                </span>
                {record.status === 'draft' ? (
                  <Edit className="w-5 h-5 text-warning" />
                ) : (
                  <FileText className="w-5 h-5 text-primary" />
                )}
              </div>
            </div>

            <div className="bg-background p-4 rounded-lg">
              {record.status === 'draft' ? (
                <p className="text-sm text-warning leading-relaxed font-medium">
                  ⚠️ Prontuário pendente - Clique para preencher
                </p>
              ) : (
                <p className="text-sm text-foreground-secondary leading-relaxed">
                  {record.mainComplaint || 'Clique para visualizar o prontuário completo'}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Record Modal */}
      {selectedRecord && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-card rounded-[24px] max-w-[800px] w-full max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-border flex items-center justify-between bg-background">
              <div className="flex items-center gap-4">
                <img
                  src={selectedRecord.patient.photo}
                  alt={selectedRecord.patient.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-primary"
                />
                <div>
                  <h2 className="text-xl font-semibold text-foreground mb-1">
                    {selectedRecord.patient.name}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Sessão #{selectedRecord.sessionNumber} - {formatDate(selectedRecord.date)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                onClick={handleCloseRecord}
                className="w-10 h-10 rounded-full hover:bg-border flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </Button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
              <div className="space-y-5">
                {/* Main Complaint */}
                <div>
                  <label className="text-sm font-semibold text-[#374151] mb-2 block">
                    Queixa Principal
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.mainComplaint}
                      onChange={(e) => setFormData({ ...formData, mainComplaint: e.target.value })}
                      rows={3}
                      placeholder="Descreva a queixa principal do paciente..."
                      className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                    />
                  ) : (
                    <p className="text-sm text-foreground leading-[22px] bg-background p-4 rounded-lg">
                      {selectedRecord.mainComplaint || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Diagnosis */}
                <div>
                  <label className="text-sm font-semibold text-[#374151] mb-2 block">
                    Diagnóstico
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.diagnosis}
                      onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                      rows={2}
                      placeholder="Diagnóstico ou hipótese diagnóstica..."
                      className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                    />
                  ) : (
                    <p className="text-sm text-foreground leading-[22px] bg-background p-4 rounded-lg">
                      {selectedRecord.diagnosis || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Treatment */}
                <div>
                  <label className="text-sm font-semibold text-[#374151] mb-2 block">
                    Tratamento / Intervenção
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.treatment}
                      onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                      rows={4}
                      placeholder="Descreva o tratamento, técnicas utilizadas, intervenções realizadas..."
                      className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                    />
                  ) : (
                    <p className="text-sm text-foreground leading-[22px] bg-background p-4 rounded-lg">
                      {selectedRecord.treatment || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Observations */}
                <div>
                  <label className="text-sm font-semibold text-[#374151] mb-2 block">
                    Observações
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.observations}
                      onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                      rows={4}
                      placeholder="Observações gerais sobre a sessão, evolução do paciente..."
                      className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                    />
                  ) : (
                    <p className="text-sm text-foreground leading-[22px] bg-background p-4 rounded-lg">
                      {selectedRecord.observations || 'Não informado'}
                    </p>
                  )}
                </div>

                {/* Next Session */}
                <div>
                  <label className="text-sm font-semibold text-[#374151] mb-2 block">
                    Próxima Sessão
                  </label>
                  {isEditing ? (
                    <Input
                      type="date"
                      value={formData.nextSession}
                      onChange={(e) => setFormData({ ...formData, nextSession: e.target.value })}
                      className="w-full h-[48px] px-4 bg-card border-2 border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                    />
                  ) : selectedRecord.nextSession ? (
                    <div className="bg-primary-lightest border border-[#A7F3D0] rounded-lg p-4">
                      <p className="text-sm text-[#065F46]">{formatDate(selectedRecord.nextSession)}</p>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground bg-background p-4 rounded-lg">
                      Não agendada
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-border flex items-center justify-between bg-background">
              <Button
                variant="outline"
                onClick={handleCloseRecord}
                className="h-[48px] px-6 bg-card text-foreground-secondary border-2 border-border rounded-lg text-sm font-semibold hover:border-primary/50 transition-all hover:scale-105"
              >
                {isEditing ? 'Cancelar' : 'Fechar'}
              </Button>

              {isEditing ? (
                <Button
                  onClick={handleSaveRecord}
                  className="h-[48px] px-6 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  Salvar Prontuário
                </Button>
              ) : (
                <Button
                  onClick={() => setIsEditing(true)}
                  className="h-[48px] px-6 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark hover:shadow-lg hover:shadow-primary/30 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <Edit className="w-4 h-4" />
                  Editar Prontuário
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
