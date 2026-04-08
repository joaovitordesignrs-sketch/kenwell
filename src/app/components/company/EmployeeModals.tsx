import { useState } from 'react';
import { X, UserPlus, Upload, Mail, User, FileText, AlertTriangle, Phone, Calendar, IdCard } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface AddEmployeeModalProps {
  onClose: () => void;
  onAdd: (employee: { 
    name: string; 
    email: string; 
    department: string;
    phone: string;
    birthDate: string;
    cpf: string;
  }) => void;
}

export function AddEmployeeModal({ onClose, onAdd }: AddEmployeeModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('');
  const [phone, setPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [cpf, setCpf] = useState('');

  const departments = ['Tecnologia', 'Marketing', 'RH', 'Vendas', 'Financeiro'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({ name, email, department, phone, birthDate, cpf });
    setName('');
    setEmail('');
    setDepartment('');
    setPhone('');
    setBirthDate('');
    setCpf('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[500px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-lightest rounded-lg flex items-center justify-center">
              <UserPlus className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              Adicionar Colaborador
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-secondary"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          O colaborador receberá um convite por e-mail para ativar a conta.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Nome completo
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Maria Silva"
                  className="h-[48px] pl-11 pr-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                E-mail corporativo
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="colaborador@empresa.com"
                  className="h-[48px] pl-11 pr-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Departamento
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
              >
                <option value="">Selecione o departamento</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Telefone
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <Input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  className="h-[48px] pl-11 pr-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Data de Nascimento
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <Input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="h-[48px] pl-11 pr-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                CPF
              </label>
              <div className="relative">
                <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <Input
                  type="text"
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  placeholder="123.456.789-00"
                  className="h-[48px] pl-11 pr-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 h-[44px] bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
            >
              Enviar Convite
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ImportCSVModalProps {
  onClose: () => void;
  onImport: (file: File) => void;
}

export function ImportCSVModal({ onClose, onImport }: ImportCSVModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith('.csv')) {
      setFile(droppedFile);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (file) {
      onImport(file);
      setFile(null);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[540px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-info-light rounded-lg flex items-center justify-center">
              <Upload className="w-5 h-5 text-info" />
            </div>
            <h3 className="text-xl font-semibold text-foreground">
              Importar Colaboradores
            </h3>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-secondary"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>

        <p className="text-sm text-muted-foreground mb-6">
          Faça upload de um arquivo CSV com as informações dos colaboradores.
        </p>

        <form onSubmit={handleSubmit}>
          {/* Drag and drop area */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
              dragging
                ? 'border-primary bg-primary-lightest'
                : 'border-border hover:border-primary/50 hover:bg-background'
            }`}
          >
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-muted-foreground" />
              </div>

              {file ? (
                <div className="mb-4">
                  <p className="text-sm font-semibold text-primary mb-1">
                    {file.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              ) : (
                <>
                  <p className="text-sm font-medium text-foreground mb-1">
                    Arraste seu arquivo CSV aqui
                  </p>
                  <p className="text-xs text-muted-foreground mb-4">
                    ou clique para selecionar
                  </p>
                </>
              )}

              <label className="cursor-pointer">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="hidden"
                />
                <span className="inline-block px-5 py-2 bg-card border border-border text-foreground-secondary rounded-md text-xs font-medium hover:bg-background transition-all">
                  Selecionar Arquivo
                </span>
              </label>
            </div>
          </div>

          {/* Format info */}
          <div className="mt-4 p-4 bg-info-light rounded-lg border border-info/20">
            <p className="text-xs text-[#1E40AF] leading-relaxed">
              <strong>Formato esperado:</strong> nome, email, departamento, telefone, data de nascimento, cpf
              <br />
              Exemplo: Maria Silva, maria@empresa.com, Tecnologia, (11) 99999-9999, 1990-01-01, 123.456.789-00
            </p>
          </div>

          {/* Download template */}
          <div className="mt-4 text-center">
            <Button
              type="button"
              variant="link"
              className="text-xs text-primary font-medium hover:underline"
            >
              Baixar modelo de CSV
            </Button>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={!file}
              className={`flex-1 h-[44px] rounded-lg text-sm font-semibold transition-all ${
                file
                  ? 'bg-primary text-white hover:bg-primary-dark shadow-md shadow-primary/20'
                  : 'bg-border text-[#94A3B8] cursor-not-allowed'
              }`}
            >
              Importar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface EditEmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: { 
    name: string; 
    email: string; 
    department: string;
    phone: string;
    birthDate: string;
    cpf: string;
  }) => void;
  employee: { 
    name: string; 
    email: string; 
    department: string;
    phone: string;
    birthDate: string;
    cpf: string;
  };
}

export function EditEmployeeModal({ isOpen, onClose, onSave, employee }: EditEmployeeModalProps) {
  const [name, setName] = useState(employee.name);
  const [email, setEmail] = useState(employee.email);
  const [department, setDepartment] = useState(employee.department);
  const [phone, setPhone] = useState(employee.phone);
  const [birthDate, setBirthDate] = useState(employee.birthDate);
  const [cpf, setCpf] = useState(employee.cpf);

  const departments = ['Tecnologia', 'Marketing', 'RH', 'Vendas', 'Financeiro'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, email, department, phone, birthDate, cpf });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[500px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-foreground">
            Editar Colaborador
          </h3>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-secondary"
          >
            <X className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Nome completo
              </label>
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                E-mail
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Departamento
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full h-[48px] px-4 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-ring"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Telefone
              </label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 99999-9999"
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                Data de Nascimento
              </label>
              <Input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#374151] mb-1.5">
                CPF
              </label>
              <Input
                type="text"
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                placeholder="123.456.789-00"
                className="h-[48px] px-4 bg-background border-border rounded-lg text-sm focus:ring-2 focus:ring-ring/20 focus:border-ring"
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="flex-1 h-[44px] bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary-dark transition-all shadow-md shadow-primary/20"
            >
              Salvar Alterações
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employeeName: string;
}

export function DeleteConfirmModal({ isOpen, onClose, onConfirm, employeeName }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-card rounded-2xl max-w-[420px] w-full p-6 shadow-2xl animate-scaleIn">
        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mb-4">
            <AlertTriangle className="w-7 h-7 text-destructive" />
          </div>

          <h3 className="text-xl font-semibold text-foreground mb-2">
            Remover Colaborador?
          </h3>

          <p className="text-sm text-muted-foreground mb-6">
            Você está prestes a remover <strong className="text-foreground">{employeeName}</strong> da plataforma. Esta ação não pode ser desfeita.
          </p>

          <div className="flex gap-3 w-full">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1 h-[44px] border-border text-foreground-secondary rounded-lg text-sm font-medium hover:bg-background transition-all"
            >
              Cancelar
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 h-[44px] rounded-lg text-sm font-semibold transition-all shadow-md shadow-red-500/20"
            >
              Sim, Remover
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}