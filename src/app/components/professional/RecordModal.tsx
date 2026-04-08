import { useState, useRef } from 'react';
import { X, FileText, Save, Calendar, Clock, User, Bold, Italic, Underline, List, ListOrdered, Heading1, Heading2, Undo, Redo, Type } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface RecordModalProps {
  isOpen: boolean;
  patientName?: string;
  patientPhoto?: string;
  sessionNumber?: number;
  date?: string;
  time?: string;
  existingData?: {
    mainComplaint?: string;
    diagnosis?: string;
    treatment?: string;
    observations?: string;
    nextSession?: string;
    freeText?: string;
  };
  onClose: () => void;
  onSave: (data: {
    mainComplaint: string;
    diagnosis: string;
    treatment: string;
    observations: string;
    nextSession: string;
    freeText: string;
    type: 'structured' | 'free';
  }) => void;
}

export function RecordModal({
  isOpen,
  patientName = 'Paciente',
  patientPhoto = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  sessionNumber = 1,
  date = new Date().toISOString().split('T')[0],
  time = '00:00',
  existingData,
  onClose,
  onSave
}: RecordModalProps) {
  const [activeTab, setActiveTab] = useState<'structured' | 'free'>('structured');
  const [formData, setFormData] = useState({
    mainComplaint: existingData?.mainComplaint || '',
    diagnosis: existingData?.diagnosis || '',
    treatment: existingData?.treatment || '',
    observations: existingData?.observations || '',
    nextSession: existingData?.nextSession || '',
  });
  const [freeText, setFreeText] = useState(existingData?.freeText || '');
  const editorRef = useRef<HTMLDivElement>(null);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  };

  const handleSave = () => {
    // Get content from editor if in free mode
    const finalFreeText = activeTab === 'free' && editorRef.current
      ? editorRef.current.innerHTML
      : freeText;

    onSave({
      ...formData,
      freeText: finalFreeText,
      type: activeTab,
    });
  };

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const isFormValid = activeTab === 'structured'
    ? formData.mainComplaint.trim().length > 0
    : editorRef.current?.innerText.trim().length || freeText.trim().length > 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-card rounded-[24px] max-w-[1000px] w-full max-h-[90vh] overflow-hidden shadow-2xl animate-slideUp">
        {/* Modal Header */}
        <div className="p-6 border-b border-border flex items-center justify-between bg-gradient-to-r from-background to-primary-lightest">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-1">
                Prontuário da Sessão
              </h2>
              <p className="text-sm text-muted-foreground">
                Escolha o formato e registre as informações clínicas
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-border flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </Button>
        </div>

        {/* Patient Info Card */}
        <div className="p-6 bg-card border-b border-secondary">
          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-background to-primary-lightest rounded-xl border border-border">
            <img
              src={patientPhoto}
              alt={patientName}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-md"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">
                  {patientName}
                </h3>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  {formatDate(date)}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  {time}
                </div>
                <div className="px-3 py-1 bg-primary text-white rounded-full text-xs font-semibold">
                  Sessão #{sessionNumber}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4 bg-card border-b border-secondary">
          <div className="flex gap-1">
            <Button
              variant="ghost"
              onClick={() => setActiveTab('structured')}
              className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-all rounded-b-none ${
                activeTab === 'structured'
                  ? 'bg-card text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-primary hover:bg-background'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Estruturado
              </div>
            </Button>
            <Button
              variant="ghost"
              onClick={() => setActiveTab('free')}
              className={`px-6 py-3 text-sm font-medium rounded-t-lg transition-all rounded-b-none ${
                activeTab === 'free'
                  ? 'bg-card text-primary border-b-2 border-primary'
                  : 'text-muted-foreground hover:text-primary hover:bg-background'
              }`}
            >
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4" />
                Texto Livre
              </div>
            </Button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-420px)] bg-[#FAFBFC]">
          {/* Structured Tab */}
          {activeTab === 'structured' && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-info-light border-l-4 border-info p-4 rounded-sm">
                <p className="text-sm text-info-dark">
                  <strong>Formato Estruturado:</strong> Campos específicos para organizar as informações clínicas de forma padronizada.
                </p>
              </div>

              {/* Main Complaint */}
              <div>
                <label className="text-sm font-semibold text-[#374151] mb-2 block flex items-center gap-2">
                  Queixa Principal <span className="text-destructive">*</span>
                  <span className="text-[11px] font-normal text-muted-foreground">(Obrigatório)</span>
                </label>
                <textarea
                  value={formData.mainComplaint}
                  onChange={(e) => setFormData({ ...formData, mainComplaint: e.target.value })}
                  rows={3}
                  placeholder="Descreva a queixa principal do paciente nesta sessão..."
                  className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                />
                <p className="text-[11px] text-placeholder mt-1">{formData.mainComplaint.length} caracteres</p>
              </div>

              {/* Diagnosis */}
              <div>
                <label className="text-sm font-semibold text-[#374151] mb-2 block">
                  Diagnóstico / Hipótese Diagnóstica
                </label>
                <textarea
                  value={formData.diagnosis}
                  onChange={(e) => setFormData({ ...formData, diagnosis: e.target.value })}
                  rows={2}
                  placeholder="Diagnóstico ou hipótese diagnóstica..."
                  className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                />
              </div>

              {/* Treatment */}
              <div>
                <label className="text-sm font-semibold text-[#374151] mb-2 block">
                  Tratamento / Intervenção
                </label>
                <textarea
                  value={formData.treatment}
                  onChange={(e) => setFormData({ ...formData, treatment: e.target.value })}
                  rows={3}
                  placeholder="Descreva as técnicas, abordagens ou intervenções aplicadas nesta sessão..."
                  className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                />
              </div>

              {/* Observations */}
              <div>
                <label className="text-sm font-semibold text-[#374151] mb-2 block">
                  Observações / Evolução
                </label>
                <textarea
                  value={formData.observations}
                  onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                  rows={4}
                  placeholder="Evolução do quadro, observações relevantes, aspectos a observar na próxima sessão..."
                  className="w-full px-4 py-3 bg-card border-2 border-border rounded-lg text-sm text-foreground placeholder:text-placeholder focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all resize-none"
                />
              </div>

              {/* Next Session */}
              <div>
                <label className="text-sm font-semibold text-[#374151] mb-2 block">
                  Próxima Sessão
                </label>
                <Input
                  type="date"
                  value={formData.nextSession}
                  onChange={(e) => setFormData({ ...formData, nextSession: e.target.value })}
                  className="w-full h-[48px] px-4 bg-card border-2 border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all"
                />
              </div>
            </div>
          )}

          {/* Free Text Tab */}
          {activeTab === 'free' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="bg-info-light border-l-4 border-info p-4 rounded-sm">
                <p className="text-sm text-info-dark">
                  <strong>Texto Livre:</strong> Escreva de forma livre e natural, como você faria em suas anotações pessoais. Use as ferramentas de formatação para destacar informações importantes.
                </p>
              </div>

              {/* Rich Text Editor Toolbar */}
              <div className="bg-card border-2 border-border rounded-t-lg p-3 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('bold')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Negrito"
                  >
                    <Bold className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('italic')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Itálico"
                  >
                    <Italic className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('underline')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Sublinhado"
                  >
                    <Underline className="w-4 h-4" />
                  </Button>
                </div>

                <div className="w-px h-6 bg-border" />

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('formatBlock', '<h1>')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Título Grande"
                  >
                    <Heading1 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('formatBlock', '<h2>')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Título Médio"
                  >
                    <Heading2 className="w-4 h-4" />
                  </Button>
                </div>

                <div className="w-px h-6 bg-border" />

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('insertUnorderedList')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Lista com Marcadores"
                  >
                    <List className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('insertOrderedList')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Lista Numerada"
                  >
                    <ListOrdered className="w-4 h-4" />
                  </Button>
                </div>

                <div className="w-px h-6 bg-border" />

                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('undo')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Desfazer"
                  >
                    <Undo className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => execCommand('redo')}
                    className="w-9 h-9 flex items-center justify-center rounded-sm hover:bg-secondary text-muted-foreground hover:text-primary transition-all"
                    title="Refazer"
                  >
                    <Redo className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Rich Text Editor */}
              <div
                ref={editorRef}
                contentEditable
                className="min-h-[400px] w-full px-5 py-4 bg-card border-2 border-border border-t-0 rounded-b-lg text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring transition-all leading-relaxed"
                dangerouslySetInnerHTML={{ __html: freeText }}
                onInput={(e) => setFreeText(e.currentTarget.innerHTML)}
                style={{
                  overflowY: 'auto',
                }}
              />

              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <FileText className="w-4 h-4" />
                <span>Dica: Use os botões da barra de ferramentas para formatar seu texto</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-border bg-background flex items-center justify-between">
          <div className="text-xs text-muted-foreground">
            {isFormValid ? (
              <span className="flex items-center gap-2 text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                Pronto para salvar
              </span>
            ) : (
              <span className="flex items-center gap-2 text-warning">
                <span className="w-2 h-2 bg-warning rounded-full"></span>
                {activeTab === 'structured'
                  ? 'Preencha a queixa principal para salvar'
                  : 'Escreva algo no prontuário para salvar'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="h-[44px] px-6 bg-card text-muted-foreground border-2 border-border rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSave}
              disabled={!isFormValid}
              className={`h-[44px] px-6 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
                isFormValid
                  ? 'bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/25'
                  : 'bg-border text-placeholder cursor-not-allowed'
              }`}
            >
              <Save className="w-4 h-4" />
              Salvar Prontuário {activeTab === 'structured' ? 'Estruturado' : 'Livre'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
